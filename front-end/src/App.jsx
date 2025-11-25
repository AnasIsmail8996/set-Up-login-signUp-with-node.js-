import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './components/pages/dashboard'
import Login from './components/pages/Login'
import SignUp from './components/pages/Signup'
import AuthRoute from './components/routes/AuthRoute'
import PrivetRoute from './components/routes/PrivetRoute'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import OTPVerify from './components/pages/OTPVerify'
import ForgotPassword from './components/pages/ForgotPassword'
import ChangePassword from './components/pages/ChangePassword'
const App = () => {
  return (
    <>
      <ToastContainer position="top-center" autoClose={4000} />
  <BrowserRouter>
  <Routes>
    <Route  element={<AuthRoute />}>
    <Route  path='/'  element={< SignUp /> } />
    <Route  path='/login'  element={< Login />} />
    <Route  path='/otpVerify'  element={< OTPVerify />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/change-password" element={<ChangePassword />} />
    </Route>

    <Route element={<PrivetRoute />}>

    <Route  path='/dashboard'  element={<Dashboard />} />
    </Route>
  
  </Routes>
  
  </BrowserRouter>
    </>
  )
}

export default App