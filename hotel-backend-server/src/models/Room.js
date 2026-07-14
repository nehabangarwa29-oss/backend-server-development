import mongoose from "mongoose";
const schema=new mongoose.Schema({
  roomNumber:{type:String,required:true,unique:true},
  type:{type:String,enum:["Single","Double","Deluxe","Suite"],required:true},
  floor:{type:Number,required:true},
  pricePerNight:{type:Number,required:true},
  capacity:{type:Number,required:true},
  status:{type:String,enum:["available","occupied","maintenance","cleaning"],default:"available"},
  amenities:[String],
  description:{type:String,default:""}
},{timestamps:true});
export const Room=mongoose.model("Room",schema);
