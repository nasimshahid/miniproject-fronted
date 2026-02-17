import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function OtpVerified() {
  const [otp, setOtp] = useState("");
  const id = sessionStorage.getItem("id");
  const navigate=useNavigate()
  async function handleOtp(e) {
    e.preventDefault();
    if (otp === "") {
      toast.error("required Field");
      return;
    }
    let response = await axios.post("http://localhost:3000/otpMatch", {
      otp,
      id,
    });
    // console.log(response);
    if (response.data.errorCode===200) {
      toast.success(response.data.message)
      navigate("/reset-password")
      
    }else{
            toast.error(response.data.message)

    }
  }
  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4 text-center"
        style={{
          width: "400px",
          borderRadius: "20px",
        }}
      >
        <h3 className="fw-bold mb-3">OTP Verification</h3>
        <p className="text-muted small mb-4">
          Enter the 6-digit OTP sent to your email
        </p>

        <form>
          {/* OTP Input */}
          <div className="mb-4">
            <input
              type="text"
              maxLength="6"
              className="form-control text-center rounded-pill shadow-sm fs-4 fw-bold"
              placeholder="----"
              style={{ letterSpacing: "10px" }}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>

          {/* Verify Button */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn fw-semibold rounded-pill py-2 shadow"
              style={{
                background: "linear-gradient(45deg, #ff416c, #ff4b2b)",
                color: "#fff",
                border: "none",
              }}
              onClick={handleOtp}
            >
              Verify OTP
            </button>
          </div>

          <div className="mt-3">
            <small className="text-muted">Didn't receive OTP? Resend</small>
          </div>
        </form>
      </div>
    </div>
  );
}

export default OtpVerified;
