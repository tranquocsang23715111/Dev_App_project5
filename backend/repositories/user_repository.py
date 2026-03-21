from models.user_model import User

def get_user_by_email(db, email):
    return db.query(User).filter(User.email == email).first()

def create_user(db, email, hashed_password):
    user = User(email=email, hashed_password=hashed_password)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user