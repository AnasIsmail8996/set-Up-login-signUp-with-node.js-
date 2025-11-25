import React, { useState, useEffect } from 'react'
import axios from "axios"
import styles from "./OPTVerify.module.css"  
import { toast } from 'react-toastify'
import { useLocation, useNavigate } from 'react-router-dom'

const OTPVerify = () => {

  const [otp, setOtp] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // If email is not passed, redirect
  useEffect(() => {
    if(!location?.state?.email){
      navigate('/');
    }
  }, [location, navigate]);
const handleVerifyOTP = async (e) => {
  e.preventDefault();
  
  if(!otp){
    return toast.error("OTP is required");
  }

  try {
    const url = `${import.meta.env.VITE_BASE_URI}/auth/otp-verify`;
    const body = { email: location.state.email, otp };

    const response = await axios.post(url, body, { withCredentials: true });

    if(response.data.status === true){
      toast.success("OTP Verified Successfully!");
      setIsSuccess(true); 
    } else {
      toast.error(response.data.message || "Invalid OTP");
    }

  } catch (error) {
    toast.error(error.response?.data?.message || "Invalid OTP");
  }
};



  const resendOTPHandler =async ()=>{
    try {
      
      const url = `${import.meta.env.VITE_BASE_URI}/auth/otp-reset`;
      const body = {email: location.state.email};
      const response = await axios.post(url, body, { withCredentials: true });
        if(response.data.status === true){
          setIsSuccess(true);
          
        }else{
          toast.success("OTP  Reset SuccessFull");

        }
    } catch (error) {
      toast.error("Resend OTP Issues")
    }
  }

  return (
    <div className={styles.wrapper}>
      
      {!isSuccess ? (
        <form onSubmit={handleVerifyOTP} className={styles.form}>
          <h2>Verify Your OTP</h2>

          <p className={styles.desc}>
            OTP has been sent to <b>{location?.state?.email}</b>
          </p>

          <input 
            type="text" 
            placeholder="Enter OTP Code" 
            value={otp} 
            onChange={(e) => setOtp(e.target.value)} 
          />

          <button type="submit">Verify Now</button>
          <p>Don't Received OTP    <button onClick={resendOTPHandler}>Resend OTP</button> </p>
        </form>
      ) : (
        <div className={styles.successCard}>
          <h2>✅ OTP Verified Successfully!</h2>
          <p>Your account is now active. You can login.</p>

          <button onClick={() => navigate('/login')}>
            Back To Login
          </button>
        </div>
      )}

    </div>
  )
}

export default OTPVerify;
