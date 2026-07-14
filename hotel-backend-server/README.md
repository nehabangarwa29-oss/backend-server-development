# Hotel Backend Server

## Run
```bash
npm install
copy .env.example .env
npm run seed
npm run dev
```

## Demo Admin
Email: admin@grandstay.com  
Password: Admin@123

## Main APIs
- POST /api/auth/login
- GET /api/auth/me
- GET/POST/PATCH/DELETE /api/rooms
- GET/POST/PATCH/DELETE /api/guests
- GET/POST /api/bookings
- PATCH /api/bookings/:id/check-in
- PATCH /api/bookings/:id/check-out
- GET/POST /api/payments
- GET /api/dashboard/stats
