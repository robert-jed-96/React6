import { useState } from "react";
import "./Auth.css";

function Register({ onSwitchToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Password requirements check
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    if (username.trim().length < 3) {
      setError("Username must be at least 3 characters long.");
      return;
    }
    if (password.length < 8 || !hasSymbol) {
      setError("Password must be at least 8 characters and include a symbol (e.g., !@#$).");
      return;
    }

    // Save credentials separately in localStorage
    localStorage.setItem("username", username.trim());
    localStorage.setItem("password", password);

    setSuccess("✅ Account created! Redirecting to login...");
    setTimeout(() => {
      onSwitchToLogin();
    }, 1500);
  };

  return (
    <div className="auth-container">
      <h2>Create Account 🐾</h2>
      <p className="auth-subtitle">Register to play Guess the Dog Breed</p>

      <form onSubmit={handleRegister} className="auth-form">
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
          placeholder="Password (8+ chars & 1 symbol)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="auth-input"
          required
        />
        <button type="submit" className="auth-btn">
          Register
        </button>
      </form>

      {error && <p className="auth-error">{error}</p>}
      {success && <p className="auth-success">{success}</p>}

      <p className="auth-switch">
        Already have an account?{" "}
        <button type="button" onClick={onSwitchToLogin} className="link-btn">
          Log in here
        </button>
      </p>
    </div>
  );
}

export default Register;
