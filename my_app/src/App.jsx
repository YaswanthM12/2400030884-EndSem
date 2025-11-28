import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RequireAuth from "./auth/RequireAuth";
import "./App.css";

export default function App() {
  return (
    <>
      <nav className="site-nav">
        <div className="brand">
          <Link to="/">MyPortal</Link>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <main className="site-main">
        <Routes>
          <Route
            path="/"
            element={
              <section className="hero">
                <h1>Student Portal — Protected Dashboard Demo</h1>
                <p>
                  Welcome to the portal demo. This app demonstrates a protected
                  dashboard using React Router and a simple auth provider.
                  Unauthenticated users are redirected to the login page.
                </p>
                <div className="hero-actions">
                  <Link to="/login" className="cta primary">
                    Get started
                  </Link>
                  <Link to="/dashboard" className="cta secondary">
                    View demo (protected)
                  </Link>
                </div>
                <ul className="features">
                  <li>Protected routes (React Router v6)</li>
                  <li>Simple auth provider stored in localStorage</li>
                  <li>Redirects back to target path after login</li>
                </ul>
              </section>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
        </Routes>
      </main>
    </>
  );
}