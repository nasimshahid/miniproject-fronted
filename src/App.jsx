import { useState } from "react";

import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./auths/Login";
import Signup from "./auths/Signup";
import ForgotPassword from "./auths/ForgotPassword";
import OtpVerified from "./auths/OtpVerified";
import ResetPassword from "./auths/ResetPassword";
import Navbar from "./components/Navbar";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import TodoList from "./pages/TodoList";
import Private from "./authenticate/Private";
import Punbic from "./authenticate/Publicj";
import AddTodo from "./pages/AddTodo";

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <BrowserRouter>
        <Navbar />

        <Routes>
            <Route element={<Punbic />}>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp-verified" element={<OtpVerified />} />
          <Route path="/reset-password" element={<ResetPassword />} />
</Route>
          <Route element={<Private />}>
            <Route path="/todo-list" element={<TodoList />} />
            <Route path="/addtodo" element={<AddTodo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
