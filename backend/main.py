from fastapi import FastAPI
from routers import todo_router
from core.config import settings
from core.database import engine
from models.todo_model import Base
from routers import auth_router
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.APP_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



app.include_router(auth_router.router)
app.include_router(todo_router.router)

