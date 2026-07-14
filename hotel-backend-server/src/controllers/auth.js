import jwt from "jsonwebtoken";
import {User} from "../models/User.js";

export async function login(req,res){
  const {email,password}=req.body;
  const user=await User.findOne({email:email?.toLowerCase()}).select("+password");
  if(!user || !(await user.comparePassword(password||"")))
    return res.status(401).json({message:"Invalid email or password"});
  const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});
  res.json({token,user:user.safe()});
}
export function me(req,res){res.json({user:req.user.safe()})}
