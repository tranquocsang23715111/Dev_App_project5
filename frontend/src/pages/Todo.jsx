import { useEffect, useState } from "react";
import api from "../services/api";

export default function Todo() {
  const [todos, setTodos] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // 👉 filter/search/sort/pagination
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(""); // "", true, false
  const [sort, setSort] = useState("-created_at");

  const [limit] = useState(5);
  const [offset, setOffset] = useState(0);

  const fetchTodos = async () => {
    try {
      const res = await api.get("/api/v1/todos", {
        params: {
          q: search || undefined,
          is_done: status === "" ? undefined : status,
          sort,
          limit,
          offset,
        },
      });

      setTodos(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [search, status, sort, offset]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const handleAdd = async () => {
    if (!title) return;

    await api.post("/api/v1/todos", {
      title,
      description,
    });

    setTitle("");
    setDescription("");
    fetchTodos();
  };

  const handleDelete = async (id) => {
    await api.delete(`/api/v1/todos/${id}`);
    fetchTodos();
  };

  const handleComplete = async (id) => {
    await api.post(`/api/v1/todos/${id}/complete`);
    fetchTodos();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo List</h2>

      <button onClick={handleLogout} style={{ float: "right" }}>
        Đăng xuất
      </button>

      {/* CREATE */}
      <input
        placeholder="Tiêu đề..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Mô tả..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleAdd}>Thêm</button>

      <hr />

      {/* 🔍 SEARCH */}
      <input
        placeholder="Tìm kiếm..."
        value={search}
        onChange={(e) => {
          setOffset(0);
          setSearch(e.target.value);
        }}
      />

      {/* 🔎 FILTER */}
      <select
        value={status}
        onChange={(e) => {
          setOffset(0);
          setStatus(e.target.value);
        }}
      >
        <option value="">Tất cả</option>
        <option value="false">Chưa xong</option>
        <option value="true">Đã xong</option>
      </select>

      {/* 🔃 SORT */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="-created_at">Mới nhất</option>
        <option value="created_at">Cũ nhất</option>
      </select>

      <hr />

      {/* LIST */}
      {todos.map((todo, index) => (
        <div
          key={todo.id}
          style={{
            marginBottom: 15,
            padding: 10,
            border: "1px solid #ccc",
            borderRadius: 8,
          }}
        >
          <h3>
            {index + 1}. {todo.title} {todo.is_done ? "✅" : "❌"}
          </h3>

          <p>{todo.description || "Không có mô tả"}</p>

          <div>
            <b>Status:</b>{" "}
            {todo.is_done ? "Hoàn thành" : "Chưa hoàn thành"}
          </div>

          <div>
            <b>Created:</b>{" "}
            {new Date(todo.created_at).toLocaleString()}
          </div>

          <div>
            <b>Updated:</b>{" "}
            {todo.updated_at
              ? new Date(todo.updated_at).toLocaleString()
              : "Chưa cập nhật"}
          </div>

          <br />

          <button onClick={() => handleComplete(todo.id)}>
            Hoàn thành
          </button>

          <button onClick={() => handleDelete(todo.id)}>
            Xoá
          </button>
        </div>
      ))}

      {/* 📄 PAGINATION */}
      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => setOffset(offset - limit)}
          disabled={offset === 0}
        >
          Prev
        </button>

        <button onClick={() => setOffset(offset + limit)}>
          Next
        </button>
      </div>
    </div>
  );
}