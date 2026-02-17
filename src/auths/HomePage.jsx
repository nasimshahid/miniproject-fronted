import React, { useEffect, useState } from "react";

function HomePage() {
    const [name, setName] = useState("");
    useEffect(() => {
        const storedName = localStorage.getItem("userName");
        if (storedName) {
            setName(storedName);
        }
    }, []);
  return (
    <div>
       <div
        className="vh-100 d-flex align-items-center text-white"
        style={{
          background: "linear-gradient(135deg, #1d2b64, #f8cdda)",
        }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">
            Welcome {name}
          </h1>
          <p className="lead mb-4">
            Glad to see you back on our platform.
          </p>
          <button
            className="btn btn-light"
            onClick={() => {
                localStorage.clear();
                window.location.href = "/";
            }}
            >
            Logout
            </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
