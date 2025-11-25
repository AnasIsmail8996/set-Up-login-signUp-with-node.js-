import React, { useState } from 'react'
import axios from "axios"
import styles from "./Login.module.css"   
import { toast } from 'react-toastify'
import { useNavigate, NavLink } from 'react-router-dom'

const Login = () => {
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate=useNavigate()
  const handleSubmit = async (e) => {
      if( !email || !password){
   toast.error("Requires Fields are missing")
      }

    e.preventDefault()
    try {
      const userObj = {  email, password }
      const url = `${import.meta.env.VITE_BASE_URI}/auth/login`
      const response = await axios.post(url, userObj, { withCredentials: true })
      console.log("Signup Response:", response.headers);
      if(response.data.status === true){
        toast.success(response.data.message)
      localStorage.setItem("token", response.data.token)
            navigate('/dashboard')
      }else{
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error("Signup Error:", error.response?.data || error.message);
    }
  }

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2>Login Account</h2>
        <input type="email" placeholder="Email Address" value={email} onChange={(e)=> setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e)=> setPassword(e.target.value)} />

        <button type="submit">Login Now</button>
              <button type="button" onClick={() => navigate("/")}>
Sign Up
</button>
      </form>
    </div>
  )
}

export default  Login