from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from jose import jwt
from datetime import datetime, timedelta

from core.database import get_db
from core.config import settings
from models.user_model import User
from schemas.auth_schema import RegisterRequest, LoginRequest

router = APIRouter(prefix="/api/v1/auth", tags=["Auth"])


# ✅ REGISTER
@router.post("/register")
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == data.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already exists")

    new_user = User(
        email=data.email,
        hashed_password=data.password  # ⚠️ chưa hash (tạm)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Register successful",
        "user_id": new_user.id
    }


# ✅ LOGIN
@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()

    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    if user.hashed_password != data.password:
        raise HTTPException(status_code=401, detail="Wrong password")

    payload = {
        "sub": str(user.id),
        "exp": datetime.utcnow() + timedelta(hours=1)
    }

    access_token = jwt.encode(
        payload,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }