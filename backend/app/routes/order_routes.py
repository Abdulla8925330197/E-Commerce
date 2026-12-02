
from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId
from jwt.exceptions import InvalidTokenError

from app.database import database
from app.schemas.order_schema import OrderCreate
from app.models.order_model import create_order_document
from app.utils.securities import decode_access_token

router = APIRouter(
    prefix="/api/orders",
    tags=["Orders"]
)

orders_collection = database["orders"]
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


# FORMAT ORDER RESPONSE
def format_order(order):
    return {
        "id": str(order["_id"]),
        "items": order["items"],
        "subtotal": order["subtotal"],
        "delivery_charge": order["delivery_charge"],
        "total": order["total"],
        "delivery_address": order["delivery_address"],
        "phone": order["phone"],
        "payment_method": order["payment_method"],
        "payment_status": order["payment_status"],
        "status": order["status"],
        "created_at": order["created_at"].isoformat()
    }


# CREATE ORDER
@router.post("/")
def create_order(
    data: OrderCreate,
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])

    cart = carts_collection.find_one(
        {"user_id": user_id}
    )

    if not cart or not cart.get("items"):
        raise HTTPException(
            status_code=400,
            detail="Your cart is empty"
        )

    order_items = []
    subtotal = 0

    for cart_item in cart["items"]:

        product_id = cart_item["product_id"]

        if not ObjectId.is_valid(product_id):
            raise HTTPException(
                status_code=400,
                detail="Invalid product ID in cart"
            )

        product = products_collection.find_one(
            {"_id": ObjectId(product_id)}
        )

        if not product:
            raise HTTPException(
                status_code=404,
                detail="A product in your cart is unavailable"
            )

        if product.get("available") is False:
            raise HTTPException(
                status_code=400,
                detail=f"{product.get('name')} is unavailable"
            )

        quantity = cart_item["quantity"]
        price = float(product.get("price", 0))

        if price < 0:
            raise HTTPException(
                status_code=400,
                detail="Invalid product price"
            )

        item_total = price * quantity

        order_items.append({
            "product_id": product_id,
            "name": product.get("name", ""),
            "image": product.get(
                "image_url",
                product.get("image", "")
            ),
            "price": price,
            "quantity": quantity,
            "item_total": item_total
        })

        subtotal += item_total

    delivery_charge = 40
    total = subtotal + delivery_charge

    if data.payment_method != "COD":
        raise HTTPException(
            status_code=400,
            detail="Currently only Cash on Delivery is supported"
        )

    order_document = create_order_document(
        user_id=user_id,
        items=order_items,
        subtotal=subtotal,
        delivery_charge=delivery_charge,
        total=total,
        delivery_address=data.delivery_address,
        phone=data.phone,
        payment_method=data.payment_method
    )

    result = orders_collection.insert_one(order_document)

    # CLEAR CART AFTER ORDER CREATION
    carts_collection.update_one(
        {"user_id": user_id},
        {"$set": {"items": []}}
    )

    saved_order = orders_collection.find_one(
        {"_id": result.inserted_id}
    )

    return {
        "status": "success",
        "message": "Order placed successfully",
        "order": format_order(saved_order)
    }


# GET ALL USER ORDERS
@router.get("/")
def get_my_orders(
    current_user: dict = Depends(get_current_user)
):
    user_id = str(current_user["_id"])

    orders = orders_collection.find(
        {"user_id": user_id}
    ).sort("created_at", -1)

    return {
        "status": "success",
        "orders": [
            format_order(order)
            for order in orders
        ]
    }


# GET SINGLE ORDER
@router.get("/{order_id}")
def get_order(
    order_id: str,
    current_user: dict = Depends(get_current_user)
):
    if not ObjectId.is_valid(order_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid order ID"
        )

    order = orders_collection.find_one({
        "_id": ObjectId(order_id),
        "user_id": str(current_user["_id"])
    })

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    return {
        "status": "success",
        "order": format_order(order)
    }


# CANCEL ORDER
@router.patch("/{order_id}/cancel")
def cancel_order(
    order_id: str,
    current_user: dict = Depends(get_current_user)
):
    if not ObjectId.is_valid(order_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid order ID"
        )

    user_id = str(current_user["_id"])

    order = orders_collection.find_one({
        "_id": ObjectId(order_id),
        "user_id": user_id
    })

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    if order["status"] != "Pending":
        raise HTTPException(
            status_code=400,
            detail="Only pending orders can be cancelled"
        )

    orders_collection.update_one(
        {"_id": ObjectId(order_id)},
        {"$set": {"status": "Cancelled"}}
    )

    return {
        "status": "success",
        "message": "Order cancelled successfully"
    }
