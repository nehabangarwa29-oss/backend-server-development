import {Router} from "express";
import {login,me} from "../controllers/auth.js";
import {protect,adminOnly} from "../middleware/auth.js";
import * as rooms from "../controllers/rooms.js";
import * as guests from "../controllers/guests.js";
import * as bookings from "../controllers/bookings.js";
import * as payments from "../controllers/payments.js";
import {stats} from "../controllers/dashboard.js";

const r=Router();
r.post("/auth/login",login);
r.get("/auth/me",protect,me);

r.get("/rooms",protect,rooms.listRooms);
r.post("/rooms",protect,adminOnly,rooms.createRoom);
r.patch("/rooms/:id",protect,adminOnly,rooms.updateRoom);
r.delete("/rooms/:id",protect,adminOnly,rooms.deleteRoom);

r.get("/guests",protect,guests.listGuests);
r.post("/guests",protect,guests.createGuest);
r.patch("/guests/:id",protect,guests.updateGuest);
r.delete("/guests/:id",protect,guests.deleteGuest);

r.get("/bookings",protect,bookings.listBookings);
r.post("/bookings",protect,bookings.createBooking);
r.patch("/bookings/:id/check-in",protect,bookings.checkIn);
r.patch("/bookings/:id/check-out",protect,bookings.checkOut);

r.get("/payments",protect,payments.listPayments);
r.post("/payments",protect,payments.createPayment);

r.get("/dashboard/stats",protect,stats);
export default r;
