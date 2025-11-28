import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import "../App.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { user, login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || "/dashboard";

  if (user) {
    nav(from, { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username.trim(), password)) nav(from, { replace: true });
    else alert("Invalid credentials — try any non-empty username & password for the demo.");
  };

  return (
    <div className="login-page card">
      <h2>Sign in to MyPortal</h2>
      <p className="muted">Use any username and password for this demo. You'll be redirected to the page you requested after sign-in.</p>

      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>

        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        <div className="actions">
          <button className="cta primary" type="submit">Sign in</button>
        </div>
      </form>

      <div className="note">
        <strong>Note:</strong> This is a client-side demonstration only — replace with a real backend for production.
      </div>
    </div>
  );
}