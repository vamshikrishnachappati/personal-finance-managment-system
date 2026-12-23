from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Goal, User
from schemas import GoalCreate, GoalResponse
from dependencies import get_current_user

router = APIRouter(prefix="/goals", tags=["Goals"])


@router.post("/", response_model=GoalResponse)
def create_goal(
    goal: GoalCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_goal = Goal(
        user_id=current_user.id,
        goal_name=goal.goal_name,
        target_amount=goal.target_amount,
        saved_amount=goal.saved_amount,
        target_date=goal.target_date
    )

    db.add(new_goal)
    db.commit()
    db.refresh(new_goal)

    return new_goal


@router.get("/", response_model=list[GoalResponse])
def get_goals(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(Goal).filter(
        Goal.user_id == current_user.id
    ).all()


@router.put("/{goal_id}/update")
def update_goal(
    goal_id: int,
    saved_amount: float,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    goal = db.query(Goal).filter(
        Goal.id == goal_id,
        Goal.user_id == current_user.id
    ).first()

    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")

    if saved_amount < 0:
        raise HTTPException(
            status_code=400,
            detail="Amount cannot be negative"
        )

    goal.saved_amount = saved_amount

    if goal.saved_amount >= goal.target_amount:
        goal.status = "Completed"
    else:
        goal.status = "In Progress"

    db.commit()
    db.refresh(goal)

    return goal