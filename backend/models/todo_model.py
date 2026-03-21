from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from core.database import Base
import datetime

class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)

    is_done = Column(Boolean, default=False)
    due_date = Column(DateTime, nullable=True)
    tags = Column(String, nullable=True)  # lưu dạng "work,study,urgent"

    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(
        DateTime,
        default=datetime.datetime.utcnow,
        onupdate=datetime.datetime.utcnow
    )

    owner_id = Column(Integer, ForeignKey("users.id"))  # 👈 giữ lại