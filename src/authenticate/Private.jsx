import { Navigate, Outlet } from "react-router-dom"

function Private(){
    let authToken =localStorage.getItem("token")
    return    authToken? <Outlet />: <Navigate to="/"/>
}

export default Private