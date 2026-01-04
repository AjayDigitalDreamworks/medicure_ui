import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Login = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("signin");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success or error

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    setMessage("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.target);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
      user_type: formData.get("user_type"),
    };

    try {
      const response = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // Include cookies for session
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setMessageType("success");
        setMessage("Login successful! Redirecting...");
        // Store user data in localStorage or context
        localStorage.setItem("user", JSON.stringify(result.user));
        setTimeout(() => navigate("/"), 2000);
      } else {
        setMessageType("error");
        setMessage(result.message);
      }
    } catch (error) {
      setMessageType("error");
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: formData.get("role"),
      user_type: formData.get("user_type"),
    };

    try {
      const response = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setMessageType("success");
        setMessage(result.message);
        setActiveTab("signin"); // Switch to login tab
      } else {
        setMessageType("error");
        setMessage(result.message);
      }
    } catch (error) {
      setMessageType("error");
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background:
          "linear-gradient(135deg, #377DFF 0%, #60A5FA 50%, #4BB543 100%)",
        color: "#1e2a39",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <div className="login-wrapper">
        <h2>MediCure</h2>
        <p>Your health journey, simplified.</p>

        {/* Message Display */}
        {message && (
          <div className={`alert ${messageType === "success" ? "alert-success" : "alert-danger"} mt-3`}>
            {message}
          </div>
        )}

        {/* Tabs */}
        <div className="tab-btns">
          <button
            className={`tab-btn ${activeTab === "signin" ? "active" : ""}`}
            onClick={() => handleTabSwitch("signin")}
          >
            Sign In
          </button>
          <button
            className={`tab-btn ${activeTab === "signup" ? "active" : ""}`}
            onClick={() => handleTabSwitch("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* Sign In Form */}
        {activeTab === "signin" && (
          <form onSubmit={handleLogin} className="tab-content active">
            <input type="hidden" name="user_type" value="patient" />

            <div className="mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="mb-2">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="••••••••"
                required
              />
            </div>

            <a href="/api/auth/forgot" className="forgot-link">
              Forgot Password?
            </a>

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        )}

        {/* Sign Up Form */}
        {activeTab === "signup" && (
          <form onSubmit={handleSignup} className="tab-content active">
            <input type="hidden" name="user_type" value="patient" />

            <div className="mb-3">
              <label>Full Name</label>
              <input type="text" className="form-control" name="name" required />
            </div>

            <div className="mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="mb-3">
              <label>Role</label>
              <select className="form-control" name="role">
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
        )}

        <p className="terms mt-3">
          By continuing, you agree to MediCure’s{" "}
          <a href="#">Terms of Service</a> and{" "}
          <a href="#">Privacy Policy</a>.
        </p>
      </div>

      {/* Inline styles from your HTML */}
      <style>{`
        :root {
          --primary-color: #377DFF;
          --secondary-color: #4BB543;
          --bg-gradient: linear-gradient(135deg, #377DFF 0%, #60A5FA 50%, #4BB543 100%);
          --text-dark: #1e2a39;
          --text-muted: #6c757d;
          --border-radius: 16px;
        }

        .login-wrapper {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: var(--border-radius);
          padding: 2.5rem 3rem;
          max-width: 420px;
          width: 100%;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
          animation: fadeIn 0.6s ease;
        }

        .login-wrapper h2 {
          font-weight: 700;
          color: white;
          text-align: center;
          margin-bottom: 1rem;
        }

        .login-wrapper p {
          color: rgba(255, 255, 255, 0.8);
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .tab-btns {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tab-btn {
          flex: 1;
          background-color: rgba(255, 255, 255, 0.2);
          border: none;
          color: #fff;
          font-weight: 500;
          padding: 0.7rem;
          border-radius: var(--border-radius);
          transition: all 0.3s ease;
        }

        .tab-btn.active {
          background-color: #fff;
          color: var(--primary-color);
          font-weight: 600;
          box-shadow: 0 3px 8px rgba(55, 125, 255, 0.2);
        }

        .tab-content {
          display: none;
          animation: fadeIn 0.4s ease;
        }

        .tab-content.active {
          display: block;
        }

        label {
          font-weight: 500;
          color: #fff;
          margin-bottom: 0.3rem;
        }

        .form-control {
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.4);
          background-color: rgba(255, 255, 255, 0.15);
          color: #fff;
        }

        .form-control:focus {
          border-color: #fff;
          box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.3);
          background-color: rgba(255, 255, 255, 0.25);
        }

        .btn-primary {
          background-color: #fff;
          color: var(--primary-color);
          font-weight: 600;
          border: none;
          border-radius: var(--border-radius);
          padding: 0.7rem;
          transition: 0.3s ease;
        }

        .btn-primary:hover {
          background-color: var(--primary-color);
          color: #fff;
        }

        .forgot-link {
          text-align: right;
          display: block;
          margin-top: -0.3rem;
          margin-bottom: 1rem;
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 0.9rem;
        }

        .forgot-link:hover {
          color: #fff;
        }

        .terms {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.85rem;
          text-align: center;
          margin-top: 1.5rem;
        }

        .terms a {
          color: #fff;
          text-decoration: underline;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 576px) {
          .login-wrapper {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
