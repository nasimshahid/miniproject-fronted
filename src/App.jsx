import { useState } from 'react'

import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './auths/Login'
import Signup from './auths/Signup'
import Home from './auths/HomePage'
import ForgotPassword from './auths/ForgotPassword'
import OtpVerified from './auths/OtpVerified'
import ResetPassword from './auths/ResetPassword'
import Navbar from './components/Navbar'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

function App() {

  return (
   <>
      <ToastContainer position="top-right" autoClose={3000} />
   <BrowserRouter>
    <Navbar/>

    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={<Signup/>}/>
      <Route path='/forgot-password' element={<ForgotPassword/>}/>
      <Route path='/otp-verified' element={<OtpVerified/>}/>
      <Route path='/reset-password' element={<ResetPassword/>}/>
      <Route path='/home' element={<Home/>}/>
    </Routes>
   </BrowserRouter>

   </>
  )
}

export default App
