const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Booking",
  new mongoose.Schema({
    name: String,
    date: String,
  })
);