import mongoose from "mongoose";
const schema=new mongoose.Schema({
  name:{type:String,required:true},
  email:{type:String,required:true,lowercase:true},
  phone:{type:String,required:true},
  address:{type:String,default:""},
  idType:{type:String,enum:["Aadhaar","Passport","Driving Licence","Other"],required:true},
  idNumber:{type:String,required:true},
  nationality:{type:String,default:"Indian"}
},{timestamps:true});
export const Guest=mongoose.model("Guest",schema);
