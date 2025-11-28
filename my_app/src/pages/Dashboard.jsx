import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
import "../App.css";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const onLogout = () => {
    logout();
    nav("/login", { replace: true });
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header card">
        <h2>Protected Dashboard</h2>
        <p className="muted">Hello {user?.username} — this dashboard is only available to authenticated users.</p>
        <div className="header-actions">
          <button className="cta secondary" onClick={onLogout}>Log out</button>
        </div>
      </header>

      <section className="grid">
        <div className="card info">
          <h3>Profile</h3>
          <p>Username: <strong>{user?.username}</strong></p>
        </div>

        <div className="card stats">
          <h3>Dashboard</h3>
          <p>Access secure student information and settings here.</p>
        </div>

        <div className="card tasks">
          <h3>Quick actions</h3>
          <ul>
            <li>View Grades</li>
            <li>View Assignments</li>
            <li>Account Settings</li>
          </ul>
        </div>
      </section>

      <footer className="muted small">This portal demo shows route protection and login flow only.</footer>
    </div>
  );
}