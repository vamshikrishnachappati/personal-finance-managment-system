import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "./services/api";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      const token = response.data.access_token;

      localStorage.setItem("access_token", token);

      alert("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <Link to="/" className="login-logo">
          <span>PF</span> Personal Finance
        </Link>

        <div className="login-welcome">
          <p className="login-tag">WELCOME BACK</p>
          <h1>Your financial journey continues here.</h1>
          <p>
            Manage your money, track your spending, and stay focused on your
            financial goals.
          </p>
        </div>

        <p className="login-copyright">
          © 2026 Personal Finance Management System
        </p>
      </div>

      <div className="login-right">
        <div className="login-card">
          <p className="login-tag">YOUR ACCOUNT</p>
          <h2>Sign in</h2>
          <p className="login-subtitle">
            Enter your details to access your dashboard.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Sign In</button>
          </form>

          <p className="login-register">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
