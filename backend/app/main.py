
import logging
import os

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pymongo.errors import PyMongoError

from app.database import client, database
from app.routes.product_routes import router as product_router
from app.routes.auth_routes import router as auth_router
from app.routes.profile_routes import router as profile_router
from app.routes.cart_routes import router as cart_router
from app.routes.order_routes import router as order_router

api = FastAPI(
    title="Mimisal Fish Market API",
    description="Seafood Ecommerce Backend",
    version="1.0.0"
)

logger = logging.getLogger(__name__)

@api.exception_handler(PyMongoError)
async def handle_database_error(
    request: Request,
    error: PyMongoError
) -> JSONResponse:
    logger.error(
        "MongoDB request failed: %s",
        error,
        exc_info=(type(error), error, error.__traceback__)
    )
    return JSONResponse(
        status_code=503,
        content={
            "detail": (
                "The product database is unavailable. Check MongoDB Atlas "
                "network access and connection settings."
            )
        }
    )

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:8081,http://127.0.0.1:8081"
    ).split(",")
    if origin.strip()
]


# Home API
@api.get("/")
def home():
    return {
        "message": "Welcome to Mimisal Fish Market API"
    }


# MongoDB Health Check
@api.get("/health")
def database_health():
    try:
        client.admin.command("ping")

        return {
            "status": "success",
            "message": "MongoDB Atlas connected successfully",
            "database": database.name
        }

    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }


# Product API Routes
api.include_router(product_router)
api.include_router(auth_router)
api.include_router(profile_router)
api.include_router(cart_router)
api.include_router(order_router)

app = CORSMiddleware(
    app=api,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)