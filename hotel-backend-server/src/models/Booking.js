import mongoose from "mongoose";
const schema=new mongoose.Schema({
  bookingCode:{type:String,required:true,unique:true},
  guest:{type:mongoose.Schema.Types.ObjectId,ref:"Guest",required:true},
  room:{type:mongoose.Schema.Types.ObjectId,ref:"Room",required:true},
  checkInDate:{type:Date,required:true},
  checkOutDate:{type:Date,required:true},
  adults:{type:Number,default:1},
  children:{type:Number,default:0},
  status:{type:String,enum:["reserved","checked-in","checked-out","cancelled"],default:"reserved"},
  totalAmount:{type:Number,required:true},
  paidAmount:{type:Number,default:0},
  createdBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}
},{timestamps:true});
export const Booking=mongoose.model("Booking",schema);
