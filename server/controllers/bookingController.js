const Booking = require("../models/Booking");

exports.createBooking = async (req, res) => {
  const data = await Booking.create(req.body);
  res.json(data);
};