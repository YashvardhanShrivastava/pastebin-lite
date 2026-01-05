const express = require("express");
const db = require("../db");
const { getNow } = require("../utils/time");

const router = express.Router();

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const now = getNow(req);

  try {
    const result = await db.query(
      "SELECT * FROM pastes WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Paste not found");
    }

    const paste = result.rows[0];

    if (paste.expires_at && new Date(paste.expires_at) <= now) {
      return res.status(404).send("Paste expired");
    }

    if (paste.max_views && paste.view_count >= paste.max_views) {
      return res.status(404).send("Paste expired");
    }

    await db.query(
      "UPDATE pastes SET view_count = view_count + 1 WHERE id = $1",
      [id]
    );

    const safeContent = paste.content
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>Paste</title>
        </head>
        <body>
          <pre>${safeContent}</pre>
        </body>
      </html>
    `);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal error");
  }
});

module.exports = router;
