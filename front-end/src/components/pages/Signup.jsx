import React, { useState } from 'react'
import axios from "axios"
import styles from "./Signup.module.css"   
import { toast } from 'react-toastify'
import { NavLink, useNavigate } from 'react-router-dom'

const Signup = () => {
  const [name, setName] = useState("")
  const [mobileNumber, setMobileNumber] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate=useNavigate()
  const handleSubmit = async (e) => {
      if(!name || !mobileNumber || !email || !password){
   toast.error("Requires Fields are missing")
      }

    e.preventDefault()
    try {
      const userObj = { name, mobileNumber, email, password }
      const url = `${import.meta.env.VITE_BASE_URI}/auth/register`
      const response = await axios.post(url, userObj, { withCredentials: true })
      console.log("Signup Response:", response.data.message);
      console.log("Success type:", typeof response.data.success, response.data.success);

     if(response.data.status === true){
       toast.success(response.data.message)
      navigate('/otpVerify', {
        state :{
          email
        }})

     }else{
      toast.error(response.data.message) 
     }
    } catch (error) {
      console.log("Signup Error:", error.response?.data || error.message);
    }
  }

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" value={name} onChange={(e)=> setName(e.target.value)} />
        <input type="number" placeholder="Mobile Number" value={mobileNumber} onChange={(e)=> setMobileNumber(e.target.value)} />
        <input type="email" placeholder="Email Address" value={email} onChange={(e)=> setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e)=> setPassword(e.target.value)} />

        <button type="submit">Sign Up</button>
       <button type="button" onClick={() => navigate("/login")}>
  Login
</button>

      </form>
    </div>
  )
}

export default Signup
