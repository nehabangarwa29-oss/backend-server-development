import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const schema=new mongoose.Schema({
  name:{type:String,required:true},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true,select:false},
  role:{type:String,enum:["admin","receptionist"],default:"receptionist"},
  isActive:{type:Boolean,default:true}
},{timestamps:true});

schema.pre("save",async function(next){
  if(!this.isModified("password")) return next();
  this.password=await bcrypt.hash(this.password,12);
  next();
});
schema.methods.comparePassword=function(p){return bcrypt.compare(p,this.password)};
schema.methods.safe=function(){return {id:this._id,name:this.name,email:this.email,role:this.role}};
export const User=mongoose.model("User",schema);
