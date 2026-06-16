const Contact = require("../models/Contact");

exports.createContact = async (req, res) => {
  const data = await Contact.create(req.body);
  res.json(data);
};