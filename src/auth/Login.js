import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

const styles = {
  bg: {
    minHeight: "100vh",
    background: "linear-gradient(120deg,#1976d2 0%, #03dac6 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    maxWidth: 400,
    width: "100%",
    background: "#fff",
    borderRadius: 18,
    boxShadow: "0 8px 36px rgba(25,118,210,0.08), 0 4px 16px rgba(3,218,198,0.08)",
    padding: "40px 32px",
    margin: "40px auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    animation: "fadein 1.2s",
  },
  heading: {
    marginBottom: 24,
    fontSize: 28,
    color: "#1976d2",
    fontWeight: 700,
    textAlign: "center",
    letterSpacing: ".5px"
  },
  input: {
    padding: "12px",
    fontSize: 16,
    margin: "8px 0 16px 0",
    borderRadius: 7,
    border: "1px solid #1976d2",
    background: "#f3f9fd"
  },
  button: {
    background: "linear-gradient(90deg,#1976d2 60%,#03dac6 100%)",
    color: "#fff",
    fontWeight: 700,
    border: "none",
    borderRadius: 7,
    fontSize: 17,
    padding: "12px",
    cursor: "pointer",
    marginBottom: 10,
    marginTop: 10,
    letterSpacing: ".5px"
  },
  error: {
    color: "#d32f2f",
    marginBottom: 8,
    fontWeight: "bold",
    textAlign: "center"
  },
  switch: {
    marginTop: 16,
    textAlign: "center"
  },
  registerLink: {
    color: "#1976d2",
    textDecoration: "underline",
    cursor: "pointer"
  }
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const ok = login(form);
    if (ok) navigate("/");
    else setError("Invalid credentials");
  }

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Login</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="email"
            name="email"
            value={form.email}
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            type="password"
            name="password"
            value={form.password}
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>
        <div style={styles.switch}>
          Don't have an account?{" "}
          <a href="/register" style={styles.registerLink}>Register</a>
        </div>
      </div>
    </div>
  );
}
