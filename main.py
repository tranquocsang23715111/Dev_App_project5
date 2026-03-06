from fastapi import FastAPI

app = FastAPI()

# Endpoint 1
@app.get("/health")
def health_check():
    return {"status": "ok"}

# Endpoint 2
@app.get("/")
def read_root():
    return {"message": "Welcome to To-Do API"}