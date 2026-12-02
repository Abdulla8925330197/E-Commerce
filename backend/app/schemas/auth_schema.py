
from pydantic import BaseModel, EmailStr, Field, ConfigDict


class RegisterSchema(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    name: str = Field(min_length=2)
    email: EmailStr
    phone: str = Field(min_length=10, max_length=15)
    password: str = Field(min_length=8)
    confirm_password: str = Field(
        alias="confirmPassword",
        min_length=8
    )


class LoginSchema(BaseModel):
    email: EmailStr
    password: str
