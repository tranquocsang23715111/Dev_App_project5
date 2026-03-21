import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/api/v1/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.access_token);

      alert("Đăng nhập thành công!");
      navigate("/");
    } catch (err) {
      alert("Sai email hoặc mật khẩu!");
      console.log(err.response?.data);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Đăng nhập</h2>

        <label>Email của bạn:</label>
        <input
          style={styles.input}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Mật khẩu:</label>
        <input
          style={styles.input}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Đăng nhập
        </button>

        <p>
          Chưa có tài khoản?{" "}
          <Link to="/register">Đăng ký</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f2f2f2",
  },
  box: {
    padding: 30,
    background: "white",
    borderRadius: 10,
    width: 300,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: 8,
    margin: "8px 0 16px 0",
  },
  button: {
    width: "100%",
    padding: 10,
    background: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};