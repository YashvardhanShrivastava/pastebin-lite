function getNow(req) {
  // TEST MODE support (assignment requirement)
  if (process.env.TEST_MODE === "1") {
    const headerNow = req.headers["x-test-now-ms"];
    if (headerNow) {
      return new Date(Number(headerNow));
    }
  }

  // normal runtime
  return new Date();
}

module.exports = { getNow };
