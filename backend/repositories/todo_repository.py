from sqlalchemy.orm import Session
from models.todo_model import Todo


def create(db: Session, todo: Todo):

    db.add(todo)
    db.commit()
    db.refresh(todo)

    return todo


def get_all(db: Session, skip: int = 0, limit: int = 10):

    return db.query(Todo).offset(skip).limit(limit).all()


def get_by_id(db: Session, id: int):

    return db.query(Todo).filter(Todo.id == id).first()


def update(db: Session):

    db.commit()


def delete(db: Session, todo: Todo):

    db.delete(todo)
    db.commit()