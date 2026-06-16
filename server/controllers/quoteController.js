const Quote = require("../models/Quote");

exports.createQuote = async (req, res) => {
  const data = await Quote.create(req.body);
  res.json(data);
};