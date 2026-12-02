
from fastapi import APIRouter, HTTPException
from datetime import datetime, timezone

from app.database import database
from app.schemas.auth_schema import RegisterSchema, LoginSchema
from app.utils.securities import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"]
)

users_collection = database["users"]


# REGISTER API
@router.post("/register")
def register_user(user: RegisterSchema):

    if user.password != user.confirm_password:
        raise HTTPException(
            status_code=400,
            detail="Passwords do not match"
        )

    existing_user = users_collection.find_one({
        "email": user.email.lower()
    })

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    user_data = {
        "name": user.name,
        "email": user.email.lower(),
        "phone": user.phone,
        "password": hash_password(user.password),
        "created_at": datetime.now(timezone.utc)
    }

    result = users_collection.insert_one(user_data)

    return {
        "status": "success",
        "message": "Account created successfully",
        "user": {
            "id": str(result.inserted_id),
            "name": user.name,
            "email": user.email.lower(),
            "phone": user.phone
        }
    }


# LOGIN API
@router.post("/login")
def login_user(user: LoginSchema):

    existing_user = users_collection.find_one({
        "email": user.email.lower()
    })

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    password_correct = verify_password(
        user.password,
        existing_user["password"]
    )

    if not password_correct:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        str(existing_user["_id"])
    )

    return {
        "status": "success",
        "message": "Login successful",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(existing_user["_id"]),
            "name": existing_user["name"],
            "email": existing_user["email"],
            "phone": existing_user.get("phone", "")
        }
    }
