import axios from "axios";
import React, { useState, useEffect } from "react";

function TodoList() {
  const [list, setList] = useState([]);
  const id = localStorage.getItem("userId");

  const getData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/addUserList",
        { params: { id } }
      );
      setList(response.data.result);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (itemId) => {
    try {
      await axios.delete(`http://localhost:3000/deleteUser/${itemId}`);
      getData(); // refresh list
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (itemId) => {
    console.log("Edit ID:", itemId);
    // Navigate or open modal here
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="min-vh-100 bg-dark d-flex justify-content-center align-items-start py-5">
      <div className="container" style={{ maxWidth: "900px" }}>
        
        <h2 className="text-center text-warning mb-5 fw-bold">
          Premium User List
        </h2>

        {list.length === 0 ? (
          <p className="text-light text-center">No Records Found</p>
        ) : (
          <div className="row">
            {list.map((item) => (
              <div className="col-md-6 mb-4" key={item._id}>
                <div
                  className="card shadow-lg border-0"
                  style={{
                    borderRadius: "20px",
                    background:
                      "linear-gradient(145deg, #1e1e1e, #2c2c2c)",
                  }}
                >
                  <div className="card-body text-light">
                    <h5 className="card-title text-warning fw-bold">
                      {item.name}
                    </h5>

                    <p className="mb-1">
                      <strong>Mobile:</strong> {item.mobileNo}
                    </p>

                    <p className="mb-1">
                      <strong>Address:</strong> {item.address}
                    </p>

                    <p className="mb-3">
                      <strong>DOB:</strong> {item.dateOfBirth}
                    </p>

                    <div className="d-flex justify-content-between">
                      <button
                        className="btn btn-outline-warning px-4 fw-bold"
                        onClick={() => handleEdit(item._id)}
                        style={{ borderRadius: "10px" }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger px-4 fw-bold"
                        onClick={() => handleDelete(item._id)}
                        style={{ borderRadius: "10px" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoList;
