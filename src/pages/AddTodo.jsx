import axios from "axios";
import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddTodo() {
  const email = localStorage.getItem("email");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    mobileNo: "",
    dateOfBirth: "",
    email: email,
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    axios
      .post("http://localhost:3000/addUser", formData)
      .then((response) => {
        console.log(response);
        if (response.data.errorCode === 200) {
          toast.success(response.data.message);
          navigate("/todo-list");
        } else {
          toast.error(response.data.message);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark">
      <div
        className="card shadow-lg p-4 border-0"
        style={{
          width: "500px",
          borderRadius: "20px",
          background: "linear-gradient(145deg, #1e1e1e, #2c2c2c)",
        }}
      >
        <h2 className="text-center mb-4 text-warning fw-bold">Add Todo</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-light">Full Name</label>
            <input
              type="text"
              className="form-control bg-dark text-light border-warning"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-light">Address</label>
            <input
              type="text"
              className="form-control bg-dark text-light border-warning"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your address"
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-light">Mobile Number</label>
            <input
              type="tel"
              className="form-control bg-dark text-light border-warning"
              name="mobileNo"
              value={formData.mobileNo}
              onChange={handleChange}
              placeholder="Enter your mobile number"
            />
          </div>

          <div className="mb-4">
            <label className="form-label text-light">Date of Birth</label>
            <input
              type="date"
              className="form-control bg-dark text-light border-warning"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 fw-bold"
            style={{ borderRadius: "10px" }}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTodo;
