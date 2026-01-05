const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true,
  },
  max: 1, // REQUIRED for Neon pooler
});

async function query(text, params) {
  return pool.query(text, params);
}

module.exports = { query };
