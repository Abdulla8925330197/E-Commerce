
from fastapi import APIRouter, HTTPException
from bson import ObjectId
from datetime import datetime, timezone

from app.database import database
from app.schemas.product_schema import (
    ProductCreate,
    ProductUpdate
)

router = APIRouter(
    prefix="/api/products",
    tags=["Products"]
)

products_collection = database["products"]


# Serialize MongoDB document
def serialize_product(product):
    if product:
        product["id"] = str(product.pop("_id"))
    return product


# CREATE PRODUCT
@router.post("/")
def create_product(product: ProductCreate):

    product_data = product.model_dump()

    product_data["created_at"] = datetime.now(timezone.utc)

    result = products_collection.insert_one(product_data)

    saved_product = products_collection.find_one(
        {"_id": result.inserted_id}
    )

    return {
        "status": "success",
        "message": "Product created successfully",
        "product": serialize_product(saved_product)
    }


# GET ALL PRODUCTS + SEARCH + CATEGORY FILTER
@router.get("/")
def get_products(
    search: str = "",
    category: str = "All"
):

    query = {}

    # Category filter
    if category.lower() != "all":
        query["category"] = {
            "$regex": f"^{category}$",
            "$options": "i"
        }

    # Search by product name
    if search.strip():
        query["name"] = {
            "$regex": search.strip(),
            "$options": "i"
        }

    products = products_collection.find(query).sort(
        "created_at", -1
    )

    product_list = [
        serialize_product(product)
        for product in products
    ]

    return {
        "status": "success",
        "count": len(product_list),
        "products": product_list
    }


# GET PRODUCT CATEGORIES
@router.get("/categories")
def get_categories():

    categories = products_collection.distinct("category")

    categories = [
        category
        for category in categories
        if isinstance(category, str) and category.strip()
    ]

    return {
        "status": "success",
        "categories": ["All"] + sorted(categories)
    }


# GET SINGLE PRODUCT
@router.get("/{product_id}")
def get_product(product_id: str):

    if not ObjectId.is_valid(product_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid product ID"
        )

    product = products_collection.find_one(
        {"_id": ObjectId(product_id)}
    )

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return {
        "status": "success",
        "product": serialize_product(product)
    }


# UPDATE PRODUCT
@router.put("/{product_id}")
def update_product(
    product_id: str,
    data: ProductUpdate
):

    if not ObjectId.is_valid(product_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid product ID"
        )

    update_data = data.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No update data provided"
        )

    result = products_collection.update_one(
        {"_id": ObjectId(product_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    updated_product = products_collection.find_one(
        {"_id": ObjectId(product_id)}
    )

    return {
        "status": "success",
        "message": "Product updated successfully",
        "product": serialize_product(updated_product)
    }


# DELETE PRODUCT
@router.delete("/{product_id}")
def delete_product(product_id: str):

    if not ObjectId.is_valid(product_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid product ID"
        )

    result = products_collection.delete_one(
        {"_id": ObjectId(product_id)}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return {
        "status": "success",
        "message": "Product deleted successfully"
    }
