import dotenv from "dotenv";
dotenv.config();
import {connectDB} from "./config/db.js";
import {User} from "./models/User.js";
import {Room} from "./models/Room.js";
import {Guest} from "./models/Guest.js";
import {Booking} from "./models/Booking.js";
import {Payment} from "./models/Payment.js";

await connectDB();
await Promise.all([Payment.deleteMany({}),Booking.deleteMany({}),Guest.deleteMany({}),Room.deleteMany({}),User.deleteMany({})]);

await User.create([
  {name:"Hotel Admin",email:"admin@grandstay.com",password:"Admin@123",role:"admin"},
  {name:"Front Desk",email:"reception@grandstay.com",password:"Reception@123",role:"receptionist"}
]);

await Room.create([
  {roomNumber:"101",type:"Single",floor:1,pricePerNight:1800,capacity:1,status:"available",amenities:["WiFi","TV","AC"]},
  {roomNumber:"102",type:"Double",floor:1,pricePerNight:2800,capacity:2,status:"available",amenities:["WiFi","TV","AC","Breakfast"]}
]);

console.log("Hotel demo data seeded successfully.");
console.log("Admin: admin@grandstay.com / Admin@123");
process.exit(0);
