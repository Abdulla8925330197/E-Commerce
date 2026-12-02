
from datetime import datetime, timezone


def create_order_document(
    user_id,
    items,
    subtotal,
    delivery_charge,
    total,
    delivery_address,
    phone,
    payment_method
):
    return {
        "user_id": user_id,
        "items": items,
        "subtotal": subtotal,
        "delivery_charge": delivery_charge,
        "total": total,
        "delivery_address": delivery_address,
        "phone": phone,
        "payment_method": payment_method,
        "payment_status": "Pending",
        "status": "Pending",
        "created_at": datetime.now(timezone.utc)
    }
