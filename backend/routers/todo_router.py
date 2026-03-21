from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from dependencies.auth import get_current_user
from core.database import get_db
from services import todo_service
from schemas.todo_schema import TodoCreate, TodoResponse
from models.user_model import User  # 👈 THÊM
from typing import Optional
from fastapi import Query


router = APIRouter(prefix="/api/v1/todos", tags=["Todos"])


# 👉 GET ALL TODOS
@router.get("")
def get_todos(
    q: Optional[str] = Query(None),
    is_done: Optional[bool] = Query(None),
    sort: Optional[str] = Query(None),
    limit: int = 10,
    offset: int = 0,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return todo_service.get_todos(
        db,
        user_id=current_user.id,
        skip=offset,
        limit=limit,
        q=q,
        is_done=is_done,
        sort=sort
    )

# 👉 CREATE TODO
@router.post("", response_model=TodoResponse)
def create_todo(
    todo: TodoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return todo_service.create_todo(db, todo, current_user.id)


# 👉 DELETE TODO
@router.delete("/{id}")
def delete_todo(
    id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return todo_service.delete_todo(db, id, current_user.id)


# 👉 COMPLETE TODO
@router.post("/{id}/complete", response_model=TodoResponse)
def complete_todo(
    id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return todo_service.complete_todo(db, id, current_user.id)