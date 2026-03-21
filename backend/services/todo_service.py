from models.todo_model import Todo
import datetime


def get_todos(db, user_id, skip, limit, q=None, is_done=None, sort=None):
    query = db.query(Todo).filter(Todo.owner_id == user_id)

    # 🔍 search
    if q:
        query = query.filter(Todo.title.ilike(f"%{q}%"))

    # ✅ filter
    if is_done is not None:
        query = query.filter(Todo.is_done == is_done)

    # 🔃 sort
    if sort:
        if sort.startswith("-"):
            field = sort[1:]
            query = query.order_by(getattr(Todo, field).desc())
        else:
            query = query.order_by(getattr(Todo, sort).asc())
    else:
        query = query.order_by(Todo.created_at.desc())

    return query.offset(skip).limit(limit).all()


def create_todo(db, data, user_id):
    todo = Todo(
        title=data.title,
        description=data.description,
        due_date=data.due_date,
        tags=data.tags,
        owner_id=user_id,
        is_done=False,
        created_at=datetime.datetime.utcnow(),
        updated_at=datetime.datetime.utcnow()
    )

    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo


def delete_todo(db, id, user_id):
    todo = db.query(Todo).filter(
        Todo.id == id,
        Todo.owner_id == user_id
    ).first()

    if not todo:
        return None

    db.delete(todo)
    db.commit()

    return {"message": "Deleted successfully"}


def complete_todo(db, id, user_id):
    todo = db.query(Todo).filter(
        Todo.id == id,
        Todo.owner_id == user_id
    ).first()

    if not todo:
        return None

    todo.is_done = True
    todo.updated_at = datetime.datetime.utcnow()  # 👈 QUAN TRỌNG

    db.commit()
    db.refresh(todo)

    return todo


def update_partial(db, id, data, user_id):
    todo = db.query(Todo).filter(
        Todo.id == id,
        Todo.owner_id == user_id
    ).first()

    if not todo:
        return None

    if data.title is not None:
        todo.title = data.title

    if data.description is not None:
        todo.description = data.description

    if data.is_done is not None:
        todo.is_done = data.is_done

    todo.updated_at = datetime.datetime.utcnow()  # 👈 QUAN TRỌNG

    db.commit()
    db.refresh(todo)

    return todo


def get_overdue_todos(db, user_id):
    now = datetime.datetime.utcnow()
    return db.query(Todo).filter(
        Todo.owner_id == user_id,
        Todo.due_date < now,
        Todo.is_done == False
    ).all()

def get_today_todos(db, user_id):
    today = datetime.datetime.utcnow().date()

    return db.query(Todo).filter(
        Todo.owner_id == user_id,
        Todo.due_date >= datetime.datetime.combine(today, datetime.time.min),
        Todo.due_date <= datetime.datetime.combine(today, datetime.time.max)
    ).all()


def get_todo_by_id(db, id, user_id):
    return db.query(Todo).filter(
        Todo.id == id,
        Todo.owner_id == user_id
    ).first()