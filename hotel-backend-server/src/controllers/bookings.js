import {Booking} from "../models/Booking.js";
import {Room} from "../models/Room.js";

export async function listBookings(req,res){
  res.json(await Booking.find().populate("guest").populate("room").sort({createdAt:-1}));
}
export async function createBooking(req,res){
  const room=await Room.findById(req.body.room);
  if(!room) return res.status(404).json({message:"Room not found"});
  const nights=Math.ceil((new Date(req.body.checkOutDate)-new Date(req.body.checkInDate))/86400000);
  if(nights<=0) return res.status(400).json({message:"Invalid booking dates"});
  const booking=await Booking.create({
    ...req.body,
    bookingCode:`GST-${Date.now().toString().slice(-8)}`,
    totalAmount:nights*room.pricePerNight,
    createdBy:req.user._id
  });
  res.status(201).json(booking);
}
export async function checkIn(req,res){
  const b=await Booking.findById(req.params.id).populate("room");
  if(!b) return res.status(404).json({message:"Booking not found"});
  b.status="checked-in"; await b.save();
  b.room.status="occupied"; await b.room.save();
  res.json(b);
}
export async function checkOut(req,res){
  const b=await Booking.findById(req.params.id).populate("room");
  if(!b) return res.status(404).json({message:"Booking not found"});
  b.status="checked-out"; await b.save();
  b.room.status="cleaning"; await b.room.save();
  res.json(b);
}
