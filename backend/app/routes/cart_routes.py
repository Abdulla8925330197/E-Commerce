
from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId
from jwt.exceptions import InvalidTokenError

from app.database import database
from app.schemas.cart_schema import CartItemCreate, CartItemUpdate
from app.utils.securities import decode_access_token
from app.models.cart_model import create_cart_document
router = APIRouter(
    prefix="/api/cart",
    tags=["Cart"]
)

carts_collection = database["carts"]
products_collection = database["products"]
security = HTTPBearer()


# VERIFY LOGIN TOKEN
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    try:
        payload = decode_access_token(credentials.credentials)
        user_id = payload.get("sub")

        if not user_id or not ObjectId.is_valid(user_id):
            raise HTTPException(
                status_code=401,
                detail="Invalid authentication token"
            )

    except InvalidTokenError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    user = database["users"].find_one(
        {"_id": ObjectId(user_id)}
    )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user


# HELPER: GET USER CART
def get_user_cart(user_id: str):
    cart = carts_collection.find_one({"user_id": user_id})

    if not cart:
        cart = create_cart_document(user_id)

    return cart


# HELPER: FORMAT CART RESPONSE
def format_cart(cart):
    items = []
    subtotal = 0

    for cart_item in cart.get("items", []):
        product = products_collection.find_one(
            {"_id": ObjectId(cart_item["product_id"])}
        )

        if not product:
            continue

        quantity = cart_item["quantity"]
        price = float(product.get("price", 0))
        item_total = price * quantity

        items.append({
            "id": str(product["_id"]),
            "name": product.get("name", ""),
            "price": price,
            "image": product.get("image", ""),
            "quantity": quantity,
            "item_total": item_total
        })

        subtotal += item_total

    delivery_charge = 40 if items else 0

    return {
        "status": "success",
        "items": items,
        "subtotal": subtotal,
        "delivery_charge": delivery_charge,
        "total": subtotal + delivery_charge
    }


# GET CART
@router.get("/")
def get_cart(
    current_user: dict = Depends(get_current_user)
):
    cart = get_user_cart(str(current_user["_id"]))

    return format_cart(cart)


# ADD PRODUCT TO CART
@router.post("/items")
def add_to_cart(
    data: CartItemCreate,
    current_user: dict = Depends(get_current_user)
):
    if not ObjectId.is_valid(data.product_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid product ID"
        )

    product = products_collection.find_one(
        {"_id": ObjectId(data.product_id)}
    )

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    user_id = str(current_user["_id"])
    cart = get_user_cart(user_id)
    items = cart.get("items", [])

    existing_item = next(
        (
            item for item in items
            if item["product_id"] == data.product_id
        ),
        None
    )

    if existing_item:
        existing_item["quantity"] += data.quantity
    else:
        items.append({
            "product_id": data.product_id,
            "quantity": data.quantity
        })

    carts_collection.update_one(
        {"user_id": user_id},
        {"$set": {"items": items}},
        upsert=True
    )

    updated_cart = get_user_cart(user_id)

    return format_cart(updated_cart)


# UPDATE CART ITEM QUANTITY
@router.put("/items/{product_id}")
def update_cart_item(
    product_id: str,
    data: CartItemUpdate,
    current_user: dict = Depends(get_current_user)
):
    if not ObjectId.is_valid(product_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid product ID"
        )

    user_id = str(current_user["_id"])
    cart = get_user_cart(user_id)
    items = cart.get("items", [])

    found = False

    for item in items:
        if item["product_id"] == product_id:
            item["quantity"] = data.quantity
            found = True
            break

    if not found:
        raise HTTPException(
            status_code=404,
            detail="Cart item not found"
        )

    carts_collection.update_one(
        {"user_id": user_id},
        {"$set": {"items": items}},
        upsert=True
    )

    return format_cart(get_user_cart(user_id))


# REMOVE PRODUCT FROM CART
@router.delete("/items/{product_id}")
def remove_cart_item(
    product_id: str,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])
    cart = get_user_cart(user_id)

    items = [
        item for item in cart.get("items", [])
        if item["product_id"] != product_id
    ]

    if len(items) == len(cart.get("items", [])):
        raise HTTPException(
            status_code=404,
            detail="Cart item not found"
        )

    carts_collection.update_one(
        {"user_id": user_id},
        {"$set": {"items": items}},
        upsert=True
    )

    return format_cart(get_user_cart(user_id))


# CLEAR ENTIRE CART
@router.delete("/")
def clear_cart(
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])

    carts_collection.update_one(
        {"user_id": user_id},
        {"$set": {"items": []}},
        upsert=True
    )

    return {
        "status": "success",
        "message": "Cart cleared successfully"
    }
