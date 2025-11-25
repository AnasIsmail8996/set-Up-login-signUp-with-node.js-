import React, { useRef, useState } from 'react'
import axios from "axios";

const Dashboard = () => {
  const [filePreview, setFilePreview] = useState(null);
  const [file, setFile] = useState(null);

  const imageRef = useRef();

  const fileHandler = () => {
    imageRef.current.click();
  };

  const imageGetFile = (event) => {
    const fileImage = event.target.files[0];
    setFile(fileImage);

    if (fileImage) {
      const reader = new FileReader();
      reader.onload = function (e) {
        setFilePreview(e.target.result);
      };
      reader.readAsDataURL(fileImage);
    }
  };

  const ImageHandler = async () => {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const url = "http://localhost:5000/api/file/upload";

      const response = await axios.post(url, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        }
      });

      console.log(response);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <button onClick={fileHandler}>Upload Image</button>

      <input 
        type="file" 
        ref={imageRef} 
        hidden 
        onChange={imageGetFile} 
      />

      {filePreview && (
        <>
          <img src={filePreview} alt="preview" width={120} />
          <button onClick={ImageHandler}>Save</button>
        </>
      )}
    </div>
  );
};

export default Dashboard;
