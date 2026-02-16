import React from "react";

function OtpVerified() {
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
          Enter the 4-digit OTP sent to your email
        </p>

        <form>
          {/* OTP Input */}
          <div className="mb-4">
            <input
              type="text"
              maxLength="4"
              className="form-control text-center rounded-pill shadow-sm fs-4 fw-bold"
              placeholder="----"
              style={{ letterSpacing: "10px" }}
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
            >
              Verify OTP
            </button>
          </div>

          <div className="mt-3">
            <small className="text-muted">
              Didn't receive OTP? Resend
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}

export default OtpVerified;
