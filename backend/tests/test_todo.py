import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


# 👉 helper tạo user + login
def get_token():
    email = "test@gmail.com"
    password = "123456"

    # 👉 tạo user trước
    client.post("/api/v1/auth/register", json={
        "email": email,
        "password": password
    })

    # 👉 login
    res = client.post("/api/v1/auth/login", json={
        "email": email,
        "password": password
    })

    print(res.status_code, res.json())  # debug nếu cần

    assert res.status_code == 200

    return res.json()["access_token"]


# ✅ test tạo thành công
def test_create_todo_success():
    token = get_token()

    res = client.post(
        "/api/v1/todos",
        json={
            "title": "Test Todo",
            "description": "Test desc"
        },
        headers={"Authorization": f"Bearer {token}"}
    )

    assert res.status_code == 200
    data = res.json()

    assert data["title"] == "Test Todo"
    assert data["description"] == "Test desc"
    assert data["is_done"] is False


# ❌ validation fail
def test_create_todo_fail():
    token = get_token()

    res = client.post(
        "/api/v1/todos",
        json={
            "title": ""   # ❌ title rỗng
        },
        headers={"Authorization": f"Bearer {token}"}
    )

    assert res.status_code == 422


# ❌ 404
def test_get_todo_not_found():
    token = get_token()

    res = client.get(
        "/api/v1/todos/999999",
        headers={"Authorization": f"Bearer {token}"}
    )

    assert res.status_code == 404


# ❌ auth fail
def test_auth_fail():
    res = client.get("/api/v1/todos")

    assert res.status_code == 401