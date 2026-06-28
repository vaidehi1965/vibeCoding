from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from data import transactions
from parser import detect_category, has_cashback

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5179",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "UPI Transaction Manager API Running"}

@app.get("/transactions")
def get_transactions():

    updated_transactions = []

    for transaction in transactions:
        transaction["category"] = detect_category(transaction["message"])
        transaction["cashback"] = has_cashback(transaction["message"])
        updated_transactions.append(transaction)

    return updated_transactions