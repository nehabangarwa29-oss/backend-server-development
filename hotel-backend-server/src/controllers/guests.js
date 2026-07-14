import {Guest} from "../models/Guest.js";
export const listGuests=async(req,res)=>res.json(await Guest.find().sort({createdAt:-1}));
export const createGuest=async(req,res)=>res.status(201).json(await Guest.create(req.body));
export const updateGuest=async(req,res)=>res.json(await Guest.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}));
export const deleteGuest=async(req,res)=>{await Guest.findByIdAndDelete(req.params.id);res.json({message:"Guest deleted"})};
