import React from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()
  return (
   <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
  <div className="container-fluid">
    <a className="navbar-brand" href="javascript:void(0)">Logo</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="mynavbar">
      <ul className="navbar-nav ms-auto">
    
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)" onClick={()=>navigate("/register")}>Signup</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="javascript:void(0)" onClick={()=>navigate("/")}>Login</a>
        </li>
      </ul>
     
    </div>
  </div>
</nav>
  )
}

export default Navbar