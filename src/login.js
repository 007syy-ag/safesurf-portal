import React, { useState } from "react";

const USERS = [
  { username: "aditya", password: "1234", role: "student", name: "Aditya Gosavi" },
  { username: "yash", password: "1234", role: "student", name: "Yash Kate" },
  { username: "admin", password: "adminpass", role: "admin", name: "Admin User" },
];

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    const found = USERS.find(
      (u) => u.username === username && u.password === password
    );
    if (found) {
      onLogin(found);
    } else {
      setMsg("Invalid credentials. Please try again.");
    }
  }

  return (
    <form style={styles.form} onSubmit={handleLogin}>
      <h2>Sign In</h2>
      <label>
        Username
        <input value={username} onChange={e => setUsername(e.target.value)} required autoFocus />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required/>
      </label>
      <button type="submit">Login</button>
      {msg && <div style={{ color: "red" }}>{msg}</div>}
    </form>
  );
}

const styles = {
  form: {
    maxWidth: 350,
    margin: "auto",
    padding: 24,
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    borderRadius: 8,
    boxShadow: "0 4px 16px #0001",
  },
};
