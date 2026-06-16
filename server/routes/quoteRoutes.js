const router = require("express").Router();
const {
  createQuote,
} = require("../controllers/quoteController");

router.post("/", createQuote);

module.exports = router;