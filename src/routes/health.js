const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
 const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({ ok: true });
});
});
module.exports = router;
