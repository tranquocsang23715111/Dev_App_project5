# 📝 Todo App - FastAPI + React

## 📌 Giới thiệu
Đây là project Todo App fullstack sử dụng:
- **Backend:** FastAPI + SQLAlchemy + JWT Auth
- **Frontend:** React (Vite)
- **Database:** SQLite (có thể nâng cấp PostgreSQL)

Ứng dụng cho phép:
- Đăng ký / đăng nhập
- Quản lý công việc cá nhân
- Filter / Search / Sort / Pagination
- Deadline + Tags
- Xem việc hôm nay / quá hạn
- Update / Delete / Complete todo
- Có test API bằng pytest

---

## 🚀 Tính năng chính

### 🔐 Authentication
- Đăng ký tài khoản
- Đăng nhập bằng JWT
- Bảo vệ API bằng Bearer Token

### ✅ Todo
- Tạo công việc
- Cập nhật công việc
- Xoá công việc
- Đánh dấu hoàn thành

### 🔍 Nâng cao
- Tìm kiếm theo title (`q`)
- Lọc theo trạng thái (`is_done`)
- Sắp xếp (`created_at`, `-created_at`)
- Phân trang (`limit`, `offset`)

### 📅 Deadline + Tags
- Thêm `due_date`
- Thêm `tags`
- Highlight task quá hạn

### 📌 Special APIs
- `/todos/today` → việc hôm nay
- `/todos/overdue` → việc quá hạn

---

## 🛠️ Cài đặt Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

👉 Server chạy tại:  
http://127.0.0.1:8000  

👉 Swagger docs:  
http://127.0.0.1:8000/docs  

---

## 🌐 Cài đặt Frontend

```bash
cd frontend
npm install
npm run dev
```

👉 Mở trình duyệt:  
http://localhost:5173  

---

## 🔐 Tài khoản test

```
email: hi@gmail.com
password: 123
```

---

## 🧪 Chạy test (Cấp 7)

```bash
cd backend
python -m pytest
```

✔️ Test gồm:
- Tạo todo thành công
- Validation fail (title rỗng)
- 404 (không tìm thấy)
- Auth fail (không có token)

---

## 📦 Cấu trúc project

```
backend/
│── main.py
│── core/
│── models/
│── schemas/
│── routers/
│── services/
│── dependencies/
│── tests/

frontend/
│── src/
│── components/
│── services/api.js
```

---

## 🔌 API Endpoints

### Auth
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### Todo
- `GET /api/v1/todos`
- `POST /api/v1/todos`
- `PUT /api/v1/todos/{id}`
- `DELETE /api/v1/todos/{id}`
- `POST /api/v1/todos/{id}/complete`

### Advanced
- `GET /api/v1/todos/today`
- `GET /api/v1/todos/overdue`

---

## ⚙️ Công nghệ sử dụng

- FastAPI
- SQLAlchemy
- Pydantic
- JWT (python-jose)
- React + Vite
- Axios
- Pytest

---

## 🧠 Kiến trúc

Project được chia rõ layer:
- **Router:** định nghĩa API
- **Service:** xử lý logic
- **Model:** database
- **Schema:** validate dữ liệu
- **Dependency:** auth, db

---

## 📈 Các cấp độ hoàn thành

- ✅ Level 0: Basic API  
- ✅ Level 4: CRUD + Auth  
- ✅ Level 5: Full Todo structure  
- ✅ Level 6: Deadline + Tags + Filter nâng cao  
- ✅ Level 7: Testing + Documentation  

---

## 📌 Ghi chú

- Sử dụng SQLite cho đơn giản  
- Password hiện chưa hash (có thể nâng cấp bcrypt)  
- JWT expire sau 1 giờ  

---

## 🎯 Kết luận

Project đã hoàn thiện:
- Full CRUD
- Authentication
- Advanced query
- Testing
- UI cơ bản

👉 Có thể mở rộng thêm:
- Docker
- Deploy (Render / Railway)
- PostgreSQL
