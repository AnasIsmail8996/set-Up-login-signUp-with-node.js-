import jwt from "jsonwebtoken";

const checkAuth = async (req, res, next) => {
  try {

    const token = req.headers?.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Access denied! Token missing.",
        status: false,
      });
    }


    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    
    req.user = decoded;


    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token!",
      status: false,
      error: error.message,
    });
  }
};

export default checkAuth;

