
from pydantic import BaseModel, Field
from typing import Optional


class ProductCreate(BaseModel):
    name: str = Field(min_length=2)
    category: str
    price: float = Field(gt=0)
    description: Optional[str] = None
    image_url: Optional[str] = None
    available: bool = True


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = Field(default=None, gt=0)
    description: Optional[str] = None
    image_url: Optional[str] = None
    available: Optional[bool] = None
