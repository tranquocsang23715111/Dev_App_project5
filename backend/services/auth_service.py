from sqlalchemy.orm import Session
from models.user_model import User
from core.security import hash_password, verify_password, create_access_token
from schemas.user_schema import UserCreate
from passlib.context import CryptContext
from fastapi import HTTPException

# ✅ REGISTER
def register_user(db: Session, email: str, password: str):
    existing = db.query(User).filter(User.email == email).first()

    if existing:
        raise Exception("Email already exists")

    user = User(
        email=email,
        hashed_password=hash_password(password)
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


# ✅ LOGIN
def authenticate_user(db: Session, email: str, password: str):
    user = db.query(User).filter(User.email == email).first()

    if not user:
        return None

    if not verify_password(password, user.hashed_password):
        return None

    return user


def login_user(user: User):
    token = create_access_token({"sub": str(user.id)})
    return token

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str):
    password = password.strip()          # bỏ khoảng trắng
    return pwd_context.hash(password[:72])   # cắt 72 bytes

def create_user(db: Session, user: UserCreate):
    existing = db.query(User).filter(User.email == user.email).first()

    if existing:
        raise HTTPException(status_code=400, detail="Email already exists")

    hashed_pw = hash_password(user.password)

    new_user = User(
        email=user.email,
        hashed_password=hashed_pw
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user