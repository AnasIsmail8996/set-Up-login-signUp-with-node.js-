import UserModel from "../models/userSchema.js";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import OTPModel from "../models/otp.js";
import jwt from "jsonwebtoken";
import { verificationEmailTemplate } from "../templates/verificationTemplate.js";
import { assign } from "nodemailer/lib/shared/index.js";

const register = async (request, response) => {
  try {
    const { name, mobileNumber, email, password } = request.body;

    if (!name || !mobileNumber || !email || !password) {
      return response.json({
        message: "Required fields are missing",
        status: false,
      });
    }


    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return response.json({
        message: "Email address already exists!",
        status: false,
      });
    }

    const hashPass = await bcrypt.hash(password, 9);


    const newUser = await UserModel.create({
      name,
      mobileNumber,
      email,
      password: hashPass,
    });

  
    const otp = uuidv4().slice(0, 6);
 const transporter = nodemailer.createTransport({
  service: "Gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Email Verification",
    html: verificationEmailTemplate(name, otp),
  });



    await OTPModel.create({ email, otp });

    return response.json({
      message: "Signup successful! Verification email sent.",
      status: true,
      newUser,
    });
  } catch (error) {
    response.json({
      message: error.message || "Something went wrong",
      status: false,
    });
  }
};

const login = async (request, response) => {
  try {
    const { email, password } = request.body;

    if (!email || !password) {
      return response.json({
        message: "Required fields are missing",
        status: false,
      });
    }

    
    const user = await UserModel.findOne({ email });
    if (!user) {
      return response.json({
        message: "Invalid email or password!",
        status: false,
      });
    }

    if (!user.isVerified) {
      return response.json({
        message: "Your email is not verified. Please verify your email address!",
        status: false,
      });
    }

   
    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      return response.json({
        message: "Invalid email or password!",
        status: false,
      });
    }

    
    const secretKey = process.env.SECRET_KEY;

    const token = jwt.sign({ _id: user._id }, secretKey, { expiresIn: "7d" });

    const userData = {
      name: user.name,
      email: user.email,
      mobileNumber: user.mobileNumber,
      _id: user._id,
      token
    };

      return response.json({
      message: "Login successfully!",
      status: true,
      data: userData,
      token,
    });
  } catch (error) {
    response.json({
      message: error.message || "Something went wrong",
      status: false,
    });
  }
};


  const OPTVerifyController = async(req , res)=>{
  try {
    const{email , otp}= req.body;
   if (!otp ||  !email) {
      return res.json({
        message: "Required fields are missing",
        status: false,
      });
    }
 const isExists= await OTPModel.findOne({email , isUsed :false}).sort({ createdAt: -1 })


 if(!isExists){
    return res.json({
        message: "Invalid OTP",
        status: false,
      });
 }

  if(isExists.otp !== otp){
    return res.json({
        message: "Invalid OTP",
        status: false,
      });
 }


 await OTPModel.findByIdAndUpdate(isExists._id,{isUsed : true} )
await UserModel.findOneAndUpdate({email}, {isVerified : true})
 res.json({
        message: "OTP Verify",
        status: true,
      });

  } catch (error) {
      res.json({
      message: error.message || "Something went wrong",
      status: false,
    });
  }
  }

  const resetOTPController = async(req , res)=>{
  try {
    const{email}= req.body;
   if ( !email) {
      return res.json({
        message: "Invalid Email",
        status: false,
      });
    }

    const user= await UserModel.findOne({email})
    if(!user){
        return res.json({
        message: "Invalid Email Address",
        status: false,
      });
    }

   const otp = uuidv4().slice(0, 6);
 const transporter = nodemailer.createTransport({
  service: "Gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Email Verification",
    html: verificationEmailTemplate(user.email, otp),
  });

   
const otpObj={
  email,
  otp
}

await OTPModel.create(otpObj)

res.json({
        message: "Reset OTP Is Created Successfully",
        status: false,
      });


  } catch (error) {
      res.json({
      message: error.message || "Something went wrong",
      status: false,
    });
  }
  }

    
const forgotPasswordController=async(req , res)=>{
  try {
    const {email}= req.body;
   if(!email){
     return res.json({
        message: "Required Fields are missing ",
        status: false,
      });
   }


   const user= await UserModel.findOne({email})
    if(!user){
     return res.json({
        message: "Invalid Email Address",
        status: false,
      });
    }

    const token=  jwt.sign({ _id: user._id,  email}, process.env.SECRET_KEY,{
      expiresIn :"10m"
    })
    const  FE_URL = `${process.env.FRONTEND_URL}/change-password?q=${token}`;
const transporter = nodemailer.createTransport({
  service: "Gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
  subject: "Email Forgot Password",
html: `
<html>
  <body style="font-family: Arial, sans-serif; background-color: #f6f6f6; padding: 40px; text-align: center;">
    <div style="background: #ffffff; padding: 40px; border-radius: 8px; display: inline-block;">
      <h2 style="color: #333;">Reset Your Password</h2>
      <p style="color: #555; font-size: 15px;">
        Click the button below to change your password:
      </p>

      <a href="${FE_URL}" target="_blank"
        style="
          background-color: #007bff;
          color: #ffffff;
          padding: 12px 24px;
          font-size: 16px;
          border-radius: 6px;
          text-decoration: none;
          display: inline-block;
          margin-top: 20px;
        ">
        Change Password
      </a>

      <p style="color: #999; font-size: 13px; margin-top: 30px;">
        If you didn't request this, you can ignore this email.
      </p>
    </div>
  </body>
</html>
`

  });

 res.json({
      message:"Please  check you'r email",
      status: true,
    }); 


  } catch (error) {
     res.json({
      message: error.message || "Something went wrong forgot Password",
      status: false,
    }); 
  }
}

const changePasswordController= async(req, res)=>{
  try {
    const {token , newPassword}= req.body;
   if(!token || !newPassword){
     return res.json({
        message: "Required Fields are missing ",
        status: false,
      });
   }

   const verifyToken=  jwt.verify(token, process.env.SECRET_KEY)
  
   if(!verifyToken.email || !verifyToken._id){
      return res.json({
      message: "Invalid Token ",
      status: false,
    }); 
   }


   const hashPass = await bcrypt.hash(newPassword , 9);
   await UserModel.findByIdAndUpdate(verifyToken._id, {
    password : hashPass,
   })

    res.json({
      message : "password has been change",
      status: true,
    })

   
  } catch (error) {
     res.json({
      message: error.message || "Something went wrong forgot Password",
      status: false,
    }); 
  }
}

export { register, login, OPTVerifyController, resetOTPController , forgotPasswordController , changePasswordController};
