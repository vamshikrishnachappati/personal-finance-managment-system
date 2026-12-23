from fastapi import FastAPI
from sqlalchemy import text

from database import engine, Base
from routers.auth import router as auth_router
import models
from fastapi.middleware.cors import CORSMiddleware
from routers.accounts import router as accounts_router
from routers.transactions import router as transactions_router
from routers.bills import router as bills_router
from routers.goals import router as goals_router
app = FastAPI()
    
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


Base.metadata.create_all(bind=engine)


app.include_router(auth_router)
app.include_router(accounts_router)
app.include_router(transactions_router)
app.include_router(bills_router)
app.include_router(goals_router)
@app.get("/")
def home():
    return {"message": "PFMS Backend is running"}


@app.get("/test-db")
def test_database():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    return {"message": "MySQL connected successfully!"}