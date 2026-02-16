import React from "react";

function ResetPassword() {
  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #232526, #414345)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "420px",
          borderRadius: "20px",
        }}
      >
        <div className="text-center mb-4">
          <h3 className="fw-bold">Reset Password</h3>
          <p className="text-muted small">
            Enter your new password below
          </p>
        </div>

        <form>
          {/* New Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">New Password</label>
            <input
              type="password"
              className="form-control rounded-pill shadow-sm"
              placeholder="Enter new password"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Confirm Password</label>
            <input
              type="password"
              className="form-control rounded-pill shadow-sm"
              placeholder="Confirm new password"
            />
          </div>

          {/* Reset Button */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn fw-semibold rounded-pill py-2 shadow"
              style={{
                background: "linear-gradient(45deg, #36d1dc, #5b86e5)",
                color: "#fff",
                border: "none",
              }}
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
