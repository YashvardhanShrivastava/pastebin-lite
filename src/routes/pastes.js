const express = require("express");
const { v4: uuidv4 } = require("uuid");
const db = require("../db");
const { getNow } = require("../utils/time");

const router = express.Router();

/**
 * POST /api/pastes
 */
router.post("/", async (req, res) => {
  const { content, ttl_seconds, max_views } = req.body;

  if (!content || typeof content !== "string" || !content.trim()) {
    return res.status(400).json({ error: "content is required" });
  }

  if (ttl_seconds && (!Number.isInteger(ttl_seconds) || ttl_seconds < 1)) {
    return res.status(400).json({ error: "ttl_seconds must be >= 1" });
  }

  if (max_views && (!Number.isInteger(max_views) || max_views < 1)) {
    return res.status(400).json({ error: "max_views must be >= 1" });
  }

  const id = uuidv4();
  const now = getNow(req);
  const expiresAt = ttl_seconds
    ? new Date(now.getTime() + ttl_seconds * 1000)
    : null;

  try {
    await db.query(
      `INSERT INTO pastes (id, content, expires_at, max_views)
       VALUES ($1, $2, $3, $4)`,
      [id, content, expiresAt, max_views || null]
    );

    const baseUrl = `${req.protocol}://${req.get("host")}`;

res.status(201).json({
  id,
  url: `${baseUrl}/p/${id}`,
});

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create paste" });
  }
});

/**
 * GET /api/pastes/:id
 */
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const now = getNow(req);

  try {
    const { rows } = await db.query(
      "SELECT * FROM pastes WHERE id = $1",
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Not found" });
    }

    const paste = rows[0];

    if (paste.expires_at && new Date(paste.expires_at) <= now) {
      return res.status(404).json({ error: "Expired" });
    }

    if (paste.max_views && paste.view_count >= paste.max_views) {
      return res.status(404).json({ error: "View limit exceeded" });
    }

    await db.query(
      "UPDATE pastes SET view_count = view_count + 1 WHERE id = $1",
      [id]
    );

    res.json({
      content: paste.content,
      remaining_views:
        paste.max_views === null
          ? null
          : paste.max_views - (paste.view_count + 1),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch paste" });
  }
});

module.exports = router;
