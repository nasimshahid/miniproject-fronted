import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Loader from "../components/Loader";

function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [loading, setLoading] = React.useState(false)
    function handleLogin(e) {
        e.preventDefault()
        if (!email.trim() || !password.trim()) {
            toast.error("Email and password are required");
            return;
        }
        let obj = {
            email: email,
            password: password,
        }
        // console.log(obj);
        setLoading(true)
        axios.post("http://localhost:3000/login", obj).then((res) => {
            // console.log(res);
            if (res.data.statusCode === 200) {
              localStorage.setItem("userName", res.data.user.name);
              localStorage.setItem("token", res.data.token);
                setTimeout(() => {
                    navigate("/home")
                    setLoading(false)
                    toast.success(res.data.result)
                }, 1000);
            } else {
                toast.error(res.data.result)
                navigate("/")
                setLoading(false)
            }
        }).catch((err) => {
            console.log(err);
            setLoading(false)
        })
    }

  return (
    <>
    {
        loading ? <Loader /> : <div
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password Field */}
            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className="form-control rounded-pill shadow-sm"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Login Button */}
            <div className="d-grid">
              <button
                type="submit"
                className="btn btn-dark rounded-pill py-2 fw-semibold shadow"
                onClick={handleLogin} >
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
    }
    </>

  );
}

export default Login;
