import api from "./api";

export const getTodos = () => api.get("/api/v1/todos");
export const createTodo = (data) => api.post("/api/v1/todos", data);
export const deleteTodo = (id) => api.delete(`/api/v1/todos/${id}`);
export const completeTodo = (id) => api.post(`/api/v1/todos/${id}/complete`);