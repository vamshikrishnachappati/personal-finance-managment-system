from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Bill, User
from schemas import BillCreate, BillResponse
from dependencies import get_current_user

router = APIRouter(prefix="/bills", tags=["Bills"])


@router.post("/", response_model=BillResponse)
def create_bill(
    bill: BillCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_bill = Bill(
        user_id=current_user.id,
        bill_name=bill.bill_name,
        category=bill.category,
        amount=bill.amount,
        due_date=bill.due_date
    )

    db.add(new_bill)
    db.commit()
    db.refresh(new_bill)

    return new_bill


@router.get("/", response_model=list[BillResponse])
def get_bills(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(Bill).filter(
        Bill.user_id == current_user.id
    ).all()


@router.put("/{bill_id}/pay")
def pay_bill(
    bill_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    bill = db.query(Bill).filter(
        Bill.id == bill_id,
        Bill.user_id == current_user.id
    ).first()

    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")

    bill.status = "Paid"

    db.commit()
    db.refresh(bill)

    return {"message": "Bill marked as paid", "bill": bill}