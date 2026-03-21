import { useEffect, useState } from "react";
import api from "../services/api";

export default function Todo() {
  const [todos, setTodos] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tags, setTags] = useState("");

  // 👉 edit mode
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // 👉 filter/search/sort/pagination
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("-created_at");

  const [limit] = useState(5);
  const [offset, setOffset] = useState(0);

  // 👉 mode
  const [mode, setMode] = useState("all");

  const fetchTodos = async () => {
    try {
      let url = "/api/v1/todos";

      if (mode === "today") url = "/api/v1/todos/today";
      if (mode === "overdue") url = "/api/v1/todos/overdue";

      const res = await api.get(url, {
        params:
          mode === "all"
            ? {
                q: search || undefined,
                is_done: status === "" ? undefined : status,
                sort,
                limit,
                offset,
              }
            : {},
      });

      setTodos(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [search, status, sort, offset, mode]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const handleAdd = async () => {
    if (!title) return;

    await api.post("/api/v1/todos", {
      title,
      description,
      due_date: dueDate ? new Date(dueDate).toISOString() : null,
      tags,
    });

    setTitle("");
    setDescription("");
    setDueDate("");
    setTags("");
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

  // 👉 START EDIT
  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
  };

  // 👉 SAVE EDIT
  const handleUpdate = async (id) => {
    await api.patch(`/api/v1/todos/${id}`, {
      title: editTitle,
      description: editDescription,
    });

    setEditingId(null);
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

      <input
        type="datetime-local"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <input
        placeholder="tags (vd: work,study)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <button onClick={handleAdd}>Thêm</button>

      <hr />

      {/* MODE */}
      <button onClick={() => setMode("all")}>Tất cả</button>
      <button onClick={() => setMode("today")}>Hôm nay</button>
      <button onClick={() => setMode("overdue")}>Quá hạn</button>

      <hr />

      {/* SEARCH */}
      {mode === "all" && (
        <>
          <input
            placeholder="Tìm kiếm..."
            value={search}
            onChange={(e) => {
              setOffset(0);
              setSearch(e.target.value);
            }}
          />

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

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="-created_at">Mới nhất</option>
            <option value="created_at">Cũ nhất</option>
          </select>
        </>
      )}

      <hr />

      {/* LIST */}
      {todos.map((todo, index) => {
        const isOverdue =
          todo.due_date &&
          new Date(todo.due_date) < new Date() &&
          !todo.is_done;

        return (
          <div
            key={todo.id}
            style={{
              marginBottom: 15,
              padding: 10,
              border: "1px solid #ccc",
              borderRadius: 8,
              backgroundColor: isOverdue
                ? "#ffe5e5"
                : todo.is_done
                ? "#e5ffe5"
                : "#fff",
            }}
          >
            {editingId === todo.id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />

                <input
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />

                <button onClick={() => handleUpdate(todo.id)}>
                  Lưu
                </button>
                <button onClick={() => setEditingId(null)}>
                  Huỷ
                </button>
              </>
            ) : (
              <>
                <h3>
                  {index + 1}. {todo.title}{" "}
                  {todo.is_done ? "✅" : "❌"}
                </h3>

                <p>{todo.description || "Không có mô tả"}</p>

                <p>Tags: {todo.tags || "Không có"}</p>

                <div>
                  <b>Status:</b>{" "}
                  {todo.is_done ? "Hoàn thành" : "Chưa hoàn thành"}
                </div>

                <div>
                  <b>Deadline:</b>{" "}
                  {todo.due_date
                    ? new Date(todo.due_date).toLocaleString()
                    : "Không có"}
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

                <button onClick={() => handleEdit(todo)}>
                  Sửa
                </button>

                <button onClick={() => handleDelete(todo.id)}>
                  Xoá
                </button>
              </>
            )}
          </div>
        );
      })}

      {/* PAGINATION */}
      {mode === "all" && (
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
      )}
    </div>
  );
}