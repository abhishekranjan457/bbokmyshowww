const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { Booking } = require('./models/Booking');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bookmyshow';

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI, { })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// Spec endpoints only:
// POST /api/booking -> save booking, return 200 on success
app.post('/api/booking', async (req, res) => {
  try {
    const { movie, seats, slot } = req.body || {};

    if (!movie || !slot || typeof seats !== 'object' || !seats) {
      return res.status(400).json({ message: 'Invalid payload' });
    }
    const total = Object.values(seats).reduce((s, v) => s + (Number(v) || 0), 0);
    if (total <= 0) {
      return res.status(400).json({ message: 'At least one seat must be selected' });
    }

    const booking = new Booking({ movie, seats, slot });
    await booking.save();
    // Return 200 and echo the booking for client to update Last Booking without GET
    return res.status(200).json({ message: 'ok', movie, seats, slot });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/booking -> return last booking or {message: "no previous booking found"}
app.get('/api/booking', async (req, res) => {
  try {
    const last = await Booking.findOne({}, {}, { sort: { createdAt: -1 } });
    if (!last) {
      return res.status(200).json({ message: 'no previous booking found' });
    }
    return res.status(200).json({ movie: last.movie, seats: last.seats, slot: last.slot });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Server error' });
  }
});

app.listen(PORT, () => console.log(`🚀 Backend listening on http://localhost:${PORT}`));
