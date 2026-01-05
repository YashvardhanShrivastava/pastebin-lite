const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    // lightweight DB check
    await db.query("SELECT 1");
    res.status(200).json({ ok: true });
  } catch (err) {
  console.error("HEALTH DB ERROR:", err.message);
  res.status(200).json({ ok: false });
}
});

module.exports = router;
