import {Room} from "../models/Room.js";
import {Guest} from "../models/Guest.js";
import {Booking} from "../models/Booking.js";
import {Payment} from "../models/Payment.js";
export async function stats(req,res){
  const [totalRooms,availableRooms,occupiedRooms,totalGuests,activeBookings,revenue]=await Promise.all([
    Room.countDocuments(),Room.countDocuments({status:"available"}),Room.countDocuments({status:"occupied"}),
    Guest.countDocuments(),Booking.countDocuments({status:{$in:["reserved","checked-in"]}}),
    Payment.aggregate([{$group:{_id:null,total:{$sum:"$amount"}}}])
  ]);
  res.json({totalRooms,availableRooms,occupiedRooms,totalGuests,activeBookings,revenue:revenue[0]?.total||0});
}
