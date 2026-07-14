import {Payment} from "../models/Payment.js";
import {Booking} from "../models/Booking.js";
export const listPayments=async(req,res)=>res.json(await Payment.find().populate("booking").populate("receivedBy","name"));
export async function createPayment(req,res){
  const booking=await Booking.findById(req.body.booking);
  if(!booking) return res.status(404).json({message:"Booking not found"});
  const remaining=booking.totalAmount-booking.paidAmount;
  if(Number(req.body.amount)>remaining) return res.status(400).json({message:`Maximum payable amount is ${remaining}`});
  const p=await Payment.create({...req.body,receivedBy:req.user._id});
  booking.paidAmount+=Number(req.body.amount); await booking.save();
  res.status(201).json(p);
}
