from pydantic import BaseModel, EmailStr

from datetime import datetime
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr

    class Config:
        from_attributes = True
class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str

from decimal import Decimal

class AccountCreate(BaseModel):
    account_name: str
    account_type: str
    balance: Decimal


class AccountResponse(BaseModel):
    id: int
    user_id: int
    account_name: str
    account_type: str
    balance: Decimal

    class Config:
        from_attributes = True
class TransactionCreate(BaseModel):
    account_id: int
    transaction_type: str
    category: str
    amount: Decimal
    description: str | None = None


class TransactionResponse(BaseModel):
    id: int
    user_id: int
    account_id: int
    transaction_type: str
    category: str
    amount: Decimal
    description: str | None
    transaction_date: datetime

    class Config:
        from_attributes = True
class BillCreate(BaseModel):
    bill_name: str
    category: str
    amount: Decimal
    due_date: datetime


class BillResponse(BaseModel):
    id: int
    user_id: int
    bill_name: str
    category: str
    amount: Decimal
    due_date: datetime
    status: str

    class Config:
        from_attributes = True
class GoalCreate(BaseModel):
    goal_name: str
    target_amount: Decimal
    saved_amount: Decimal = 0
    target_date: datetime


class GoalResponse(BaseModel):
    id: int
    user_id: int
    goal_name: str
    target_amount: Decimal
    saved_amount: Decimal
    target_date: datetime
    status: str

    class Config:
        from_attributes = True