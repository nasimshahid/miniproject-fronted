import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ResetPassword() {
      const [password, setPassword] = React.useState("")
      const [confirmPassword, setConfirmPassword] = React.useState("")
      const navigate=useNavigate()
  const id = sessionStorage.getItem("id");
     async function handleUpdate(e){
         e.preventDefault(e)
                if (password === "" || confirmPassword === "") {
        
                    toast.error("All fields are required")
                    return
                }
                if (password !== confirmPassword) {
                    toast.error("Password and confirm password should be same")
                    return
                }
                if (password.length < 6) {
                    toast.error("Password should be at least 6 characters")
                    return
                }
          let response=   await   axios.post("http://localhost:3000/setPassword",{id,password})
console.log(response);
if (response.data.errorCode===200) {
  toast.success(response.data.message)
  navigate("/")
  sessionStorage.clear()
  
}else{
   toast.success(response.data.message)
}

      }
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
               value={password}
                                    onChange={(e) => setPassword(e.target.value)}
              
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Confirm Password</label>
            <input
              type="password"
              className="form-control rounded-pill shadow-sm"
              placeholder="Confirm new password"
               value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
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
              onClick={handleUpdate}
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
