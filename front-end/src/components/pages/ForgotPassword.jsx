import axios from "axios";
import React, { useState } from "react";
import styles from "./ForgotPassword.module.css";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      if (!email) return toast.error("Email is required");

      const url = `${import.meta.env.VITE_BASE_URI}/auth/forgot-password`;
      const response = await axios.post(url, { email });

      toast.success(response.data.message);

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleForgotPassword}>
        <h2>Forgot Password</h2>
        <p className={styles.desc}>
          Enter your email and we will send you a password reset link.
        </p>

        <input 
          type="email" 
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Send Reset Link</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
