
import os
import certifi

from pymongo import MongoClient
from dotenv import load_dotenv
from urllib.parse import quote_plus

load_dotenv()

USERNAME = os.getenv("MONGODB_USERNAME")
PASSWORD = os.getenv("MONGODB_PASSWORD")
DATABASE_NAME = os.getenv("DATABASE_NAME")

if not USERNAME or not PASSWORD or not DATABASE_NAME:
    raise ValueError("MongoDB environment variables missing")

USERNAME = quote_plus(USERNAME)
PASSWORD = quote_plus(PASSWORD)

MONGODB_URI = (
    f"mongodb+srv://{USERNAME}:{PASSWORD}"
    "@mimisalcluster.h0zj9hb.mongodb.net/"
)

client = MongoClient(
    MONGODB_URI,
    tlsCAFile=certifi.where(),
    serverSelectionTimeoutMS=15000,
    connectTimeoutMS=15000,
    socketTimeoutMS=20000
)

database = client[DATABASE_NAME]

try:
    client.admin.command("ping")
    print("MongoDB Atlas Connected Successfully!")

except Exception as error:
    print("MongoDB Connection Failed:", repr(error))
