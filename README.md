# Pastebin Lite – Take Home Assignment

This is a small Pastebin-like backend application where users can create text pastes and share them using a unique link.  
Each paste can optionally expire based on time (TTL) or number of views.

The project is built as part of a take-home assignment and is designed to pass automated tests.

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL (Neon)
- Hosted on Vercel / Render

---

## Features

- Create a text paste
- Generate a shareable link
- Fetch paste via API (JSON)
- View paste via browser (HTML)
- Optional expiry:
  - Time-based (TTL)
  - View-count limit
- Deterministic time support for testing
- Safe HTML rendering (no script execution)

---

## API Endpoints

### Health Check
GET /api/healthz

Response:

{ "ok": true }


Create a Paste
POST /api/pastes


Request Body:

{
  "content": "Hello World",
  "ttl_seconds": 60,
  "max_views": 5
}


Response:

{
  "id": "uuid",
  "url": "https://your-domain/p/<id>"
}

Fetch a Paste (API)
GET /api/pastes/:id


Response:

{
  "content": "Hello World",
  "remaining_views": 4,
  "expires_at": "2026-01-01T00:00:00.000Z"
}


Each successful API fetch counts as one view.

View a Paste (HTML)
GET /p/:id

Persistence Layer

PostgreSQL is used as the persistence layer, hosted on Neon.
This ensures data durability across requests and works correctly in serverless environments.

Deterministic Time Support

When TEST_MODE=1 is enabled, the following request header is used as the current time for expiry logic:

x-test-now-ms: <milliseconds since epoch>


This feature exists to support automated testing of time-based expiry.

Running the Project Locally
Prerequisites

Node.js (v18 or later)

PostgreSQL database (Neon recommended)

Setup
npm install


Create a .env file:

PORT=3000
DATABASE_URL=your_postgres_connection_string
TEST_MODE=0


Start the server: 
npm run dev
