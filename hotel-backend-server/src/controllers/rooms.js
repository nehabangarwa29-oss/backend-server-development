import {Room} from "../models/Room.js";
export const listRooms=async(req,res)=>res.json(await Room.find().sort({roomNumber:1}));
export const createRoom=async(req,res)=>res.status(201).json(await Room.create(req.body));
export const updateRoom=async(req,res)=>res.json(await Room.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}));
export const deleteRoom=async(req,res)=>{await Room.findByIdAndDelete(req.params.id);res.json({message:"Room deleted"})};
