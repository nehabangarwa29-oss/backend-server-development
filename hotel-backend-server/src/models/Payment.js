import mongoose from "mongoose";
const schema=new mongoose.Schema({
  booking:{type:mongoose.Schema.Types.ObjectId,ref:"Booking",required:true},
  amount:{type:Number,required:true},
  method:{type:String,enum:["Cash","Card","UPI","Bank Transfer"],required:true},
  receivedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}
},{timestamps:true});
export const Payment=mongoose.model("Payment",schema);
