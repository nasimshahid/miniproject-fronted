import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate()
  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #1f1c2c, #928dab)",
      }}
    >
      <div className="card shadow-lg border-0 p-4" style={{ width: "400px", borderRadius: "20px" }}>
        
        <div className="text-center mb-4">
          <h3 className="fw-bold text-dark">Welcome Back</h3>
          <p className="text-muted small">Login to your account</p>
        </div>

        <form>
          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email address</label>
            <input
              type="email"
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter your email"
            />
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter your password"
            />
          </div>

          {/* Login Button */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn btn-dark rounded-pill py-2 fw-semibold shadow"
            >
              Login
            </button>
          </div>

          {/* Extra Links */}
          <div className="text-center mt-3">
            <small className="text-muted" onClick={()=>navigate("/forgot-password")} style={{cursor:"pointer"}}>
              Forgot Password?
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
