import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
 import { dbConnect } from "./db/config.js";
import authRoutes from "./routes/authRoutes.js";
import noteRoute from "./routes/noteRoute.js";
import { cloudinaryConfig } from "./db/cloudinary.js";
import imageRoute from "./routes/imageRoute.js";

const app= express();

const PORT= process.env.PORT || 3000



app.use(cors({
  origin: "http://localhost:5173",   
  credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"]
}));

app.use(express.json())
app.use(express.urlencoded({ extended : true }))

// db connection
dbConnect()
cloudinaryConfig()


// all Routes
app.use("/api/auth", authRoutes)
app.use("/api/note" , noteRoute )
app.use("/api/file" , imageRoute )




app.listen(PORT, () =>
  console.log(`server running on http://localhost:${PORT}`)
);
