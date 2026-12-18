import { useState } from "react";
import "./Auth.css";

function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const savedUsername = localStorage.getItem("username");
    const savedPassword = localStorage.getItem("password");

    if (!savedUsername || !savedPassword) {
      setError("No account found. Please register first!");
      return;
    }

    if (username.trim() === savedUsername && password === savedPassword) {
      onLoginSuccess();
    } else {
      setError("❌ Incorrect username or password.");
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome Back 🐶</h2>
      <p className="auth-subtitle">Log in to start playing</p>

      <form onSubmit={handleLogin} className="auth-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="auth-input"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="auth-input"
          required
        />
        <button type="submit" className="auth-btn">
          Log In
        </button>
      </form>

      {error && <p className="auth-error">{error}</p>}

      <p className="auth-switch">
        Don't have an account?{" "}
        <button type="button" onClick={onSwitchToRegister} className="link-btn">
          Register here
        </button>
      </p>
    </div>
  );
}

export default Login;
