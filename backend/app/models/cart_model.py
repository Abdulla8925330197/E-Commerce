
from typing import TypedDict


class CartItemModel(TypedDict):
    product_id: str
    quantity: int


class CartModel(TypedDict):
    user_id: str
    items: list[CartItemModel]


def create_cart_document(user_id: str) -> CartModel:
    return {
        "user_id": user_id,
        "items": [],
    }
