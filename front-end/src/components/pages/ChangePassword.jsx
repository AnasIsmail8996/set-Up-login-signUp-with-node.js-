import axios from "axios";
import React, { useState } from "react";
import styles from "./ChangePassword.module.css";
import { toast } from "react-toastify";
import { useSearchParams, useNavigate } from "react-router-dom";

const ChangePassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [URLSearchParams] = useSearchParams();
  const token = URLSearchParams.get("q"); // token from email link
  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    e.preventDefault();

    try {
      if (!newPassword || !confirmNewPassword)
        return toast.error("All fields are required");

      if (newPassword !== confirmNewPassword)
        return toast.error("Passwords do not match!");

      const url = `${import.meta.env.VITE_BASE_URI}/auth/change-password`;
      const response = await axios.post(url, { token, newPassword });
       
      if(response.data.status){
           toast.success(response.data.message);
          navigate("/login");
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleChangePassword}>
        <h2>Change Password</h2>

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
        />

        <button type="submit">Update Password</button>
      </form>
    </div>
  );
};

export default ChangePassword;
