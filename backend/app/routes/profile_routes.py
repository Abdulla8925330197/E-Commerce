
from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId
from jwt.exceptions import InvalidTokenError

from app.database import database
from app.schemas.profile_schema import ProfileUpdateSchema
from app.utils.securities import decode_access_token

router = APIRouter(
    prefix="/api/profile",
    tags=["Profile"]
)

users_collection = database["users"]

security = HTTPBearer()


# VERIFY LOGIN TOKEN
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        payload = decode_access_token(token)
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

    user = users_collection.find_one(
        {"_id": ObjectId(user_id)}
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return user


# GET MY PROFILE
@router.get("/me")
def get_my_profile(
    current_user: dict = Depends(get_current_user)
):

    return {
        "status": "success",
        "message": "Profile fetched successfully",
        "user": {
            "id": str(current_user["_id"]),
            "name": current_user.get("name", ""),
            "email": current_user.get("email", ""),
            "phone": current_user.get("phone", "")
        }
    }


# UPDATE MY PROFILE
@router.put("/me")
def update_my_profile(
    data: ProfileUpdateSchema,
    current_user: dict = Depends(get_current_user)
):

    update_data = data.model_dump(
        exclude_unset=True,
        exclude_none=True
    )

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="Please provide profile details to update"
        )

    result = users_collection.update_one(
        {"_id": current_user["_id"]},
        {"$set": update_data}
    )

    updated_user = users_collection.find_one(
        {"_id": current_user["_id"]}
    )

    return {
        "status": "success",
        "message": "Profile updated successfully",
        "user": {
            "id": str(updated_user["_id"]),
            "name": updated_user.get("name", ""),
            "email": updated_user.get("email", ""),
            "phone": updated_user.get("phone", "")
        }
    }
