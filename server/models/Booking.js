const mongoose = require('mongoose');

const SeatsSchema = new mongoose.Schema({
  A1: { type: Number, default: 0 },
  A2: { type: Number, default: 0 },
  A3: { type: Number, default: 0 },
  A4: { type: Number, default: 0 },
  B1: { type: Number, default: 0 },
  B2: { type: Number, default: 0 },
  B3: { type: Number, default: 0 },
  B4: { type: Number, default: 0 },
  C1: { type: Number, default: 0 },
  C2: { type: Number, default: 0 },
  C3: { type: Number, default: 0 },
  C4: { type: Number, default: 0 },
  D1: { type: Number, default: 0 },
  D2: { type: Number, default: 0 },
}, { _id: false });

const BookingSchema = new mongoose.Schema({
  movie: { type: String, required: true },
  seats: { type: SeatsSchema, required: true },
  slot:  { type: String, required: true },
}, { timestamps: true, versionKey: false });

const Booking = mongoose.model('Booking', BookingSchema);
module.exports = { Booking };
