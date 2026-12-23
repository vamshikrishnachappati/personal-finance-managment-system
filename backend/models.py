from sqlalchemy import Column, Integer, String, DateTime,ForeignKey, Numeric
from sqlalchemy.sql import func
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
class Account(Base):
    __tablename__ = "accounts"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    account_name = Column(String(100), nullable=False)

    account_type = Column(String(50), nullable=False)

    balance = Column(Numeric(12, 2), nullable=False, default=0)
class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    account_id = Column(Integer, ForeignKey("accounts.id"), nullable=False)

    transaction_type = Column(String(20), nullable=False)

    category = Column(String(100), nullable=False)

    amount = Column(Numeric(12, 2), nullable=False)

    description = Column(String(255), nullable=True)

    transaction_date = Column(DateTime, server_default=func.now())
class Bill(Base):
    __tablename__ = "bills"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    bill_name = Column(String(100), nullable=False)

    category = Column(String(100), nullable=False)

    amount = Column(Numeric(12, 2), nullable=False)

    due_date = Column(DateTime, nullable=False)

    status = Column(String(20), default="Pending")
class Goal(Base):
    __tablename__ = "goals"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    goal_name = Column(String(100), nullable=False)
    target_amount = Column(Numeric(12, 2), nullable=False)
    saved_amount = Column(Numeric(12, 2), default=0)
    target_date = Column(DateTime, nullable=False)
    status = Column(String(20), default="In Progress")