
from pydantic import BaseModel, Field, ConfigDict


class ProfileUpdateSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str | None = Field(default=None, min_length=2)
    phone: str | None = Field(default=None, min_length=10, max_length=15)
