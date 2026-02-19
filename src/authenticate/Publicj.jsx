import { Navigate, Outlet } from "react-router-dom"

function Punbic(){
    let authToken =localStorage.getItem("token")
    return    authToken?  <Navigate to="todo-list"/>:<Outlet />
}

export default Punbic