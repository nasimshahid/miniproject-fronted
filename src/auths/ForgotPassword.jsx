import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  async function handleReset(e) {
    e.preventDefault();
    if (email === "") {
      toast.error("Reqiured Field");
      return;
    }
    let res = await axios.post("http://localhost:3000/forgotPassword", {
      email,
    });

    if (res.data.errorCode === 200) {
      toast.success(res.data.message);
      sessionStorage.setItem("id", res.data.otpData._id);
      navigate("/otp-verified");
    } else {
      toast.error(res.data.message);
      navigate("/register");
    }
    console.log(res);
  }
  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "400px",
          borderRadius: "20px",
        }}
      >
        <div className="text-center mb-4">
          <h3 className="fw-bold">Forgot Password</h3>
          <p className="text-muted small">
            Enter your registered email to reset password
          </p>
        </div>

        <form>
          {/* Email Field */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn fw-semibold rounded-pill py-2 shadow"
              style={{
                background: "linear-gradient(45deg, #00c6ff, #0072ff)",
                color: "#fff",
                border: "none",
              }}
              onClick={handleReset}
            >
              Send Reset Link
            </button>
          </div>

          <div className="text-center mt-3">
            <small className="text-muted">
              Remember your password?{" "}
              <span onClick={() => navigate("/")}>Login</span>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
