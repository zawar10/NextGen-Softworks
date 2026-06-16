const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Quote",
  new mongoose.Schema({
    name: String,
    service: String,
  })
);