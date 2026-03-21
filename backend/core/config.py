from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "Todo App"
    SECRET_KEY: str = "supersecret123"
    ALGORITHM: str = "HS256"   # 👈 THÊM DÒNG NÀY

    class Config:
        env_file = ".env"

settings = Settings()