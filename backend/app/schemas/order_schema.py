
from pydantic import BaseModel, Field, ConfigDict


class OrderCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    delivery_address: str = Field(min_length=5)
    phone: str = Field(min_length=10)
    payment_method: str = "COD"


class OrderStatusUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    status: str
