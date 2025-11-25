import express from "express";
import { upload } from "../middlewares/multerMiddleware.js";
import { cloudinaryUploader } from "../db/cloudinary.js";
import checkAuth from "../middlewares/authMiddleware.js";
import UserModel from "../models/userSchema.js";
import fs from "fs";

const imageRoute = express.Router();

imageRoute.post('/upload', checkAuth, upload.single('image'), async (req, res) => {
    try {
        const response = await cloudinaryUploader.upload(req.file.path);

        const id = req.user._id;

        const updatedUser = await UserModel.findByIdAndUpdate(
            id,
            { imageUrl: response.secure_url },
            { new: true }
        );

        return res.json({
            success: true,
            message: "Profile image updated!",
            url: response.secure_url,   
            user: updatedUser
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            error: error.message
        });
    } finally {
  if (req.file?.path && fs.existsSync(req.file.path)) {
    fs.unlinkSync(req.file.path);
  }
}

});

export default imageRoute;
