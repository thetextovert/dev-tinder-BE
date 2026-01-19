import jwt from "jsonwebtoken";
import { User } from "../model/user.js";
export const userAuth= async(req,res,next) => {
  try {
    const token = req.cookies.token;
    console.log("Auth middleware token:", token);
    if (!token) {
      return res.status(401).send("Access denied. No token provided.");
    }
    const decoded = jwt.verify(token, "DEV@123");
    const {_id} = decoded;
    const user=await User.findById(_id);
    if (!user) {
      return res.status(401).send("Access denied. User not found.");
    }   
    req.user = user; //attach user to request object
    next(); //move to the next middleware or route handler
  }catch (error) {
    res.status(400).send("Invalid token: " + error.message);
  }
};