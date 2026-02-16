import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
function Signup() {
    const [name, setName] = React.useState("")
    const [email, setEmail] = React.useState("")
    const [password, setPassword] = React.useState("")
    const [confirmPassword, setConfirmPassword] = React.useState("")
    const [loading, setLoading] = React.useState(false)
    const navigate = useNavigate()
    function handleSubmit(e) {
        e.preventDefault()
        if (name === "" || email === "" || password === "" || confirmPassword === "") {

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
        let obj = {
            name: name,
            email: email,
            password: password,
        }
        console.log(obj);
        setLoading(true)
        axios.post("http://localhost:3000/register", obj).then((res) => {
            console.log(res);
            if (res.data.code === 200) {
                setTimeout(() => {
                    navigate("/")
                    setLoading(false)
                    toast.success(res.data.message)

                }, 5000);

            } else {
                toast.info(res.data.result)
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
                        background: "linear-gradient(135deg, #141e30, #243b55)",
                    }}
                >
                    <div
                        className="card shadow-lg border-0 p-4"
                        style={{
                            width: "420px",
                            borderRadius: "20px",
                            backdropFilter: "blur(10px)",
                        }}
                    >
                        <div className="text-center mb-4">
                            <h3 className="fw-bold">Create Account</h3>
                            <p className="text-muted small">
                                Sign up to get started
                            </p>
                        </div>

                        <form>
                            {/* Name */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Full Name</label>
                                <input
                                    type="text"
                                    className="form-control rounded-pill shadow-sm"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            {/* Email */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Email Address</label>
                                <input
                                    type="email"
                                    className="form-control rounded-pill shadow-sm"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            {/* Password */}
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Password</label>
                                <input
                                    type="password"
                                    className="form-control rounded-pill shadow-sm"
                                    placeholder="Enter password"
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
                                    placeholder="Confirm password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>

                            {/* Signup Button */}
                            <div className="d-grid">
                                <button
                                    type="submit"
                                    className="btn btn-light fw-semibold rounded-pill py-2 shadow"
                                    style={{
                                        background: "linear-gradient(45deg, #ff512f, #dd2476)",
                                        color: "#fff",
                                        border: "none",
                                    }}
                                    onClick={handleSubmit}
                                >
                                    Sign Up
                                </button>
                            </div>

                            <div className="text-center mt-3">
                                <small className="text-muted">
                                    Already have an account? Login
                                </small>
                            </div>
                        </form>
                    </div>
                </div>
            }

        </>
    );
}

export default Signup;
