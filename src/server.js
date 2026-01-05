require("dotenv").config();
const app = require("./app");

console.log("DATABASE_URL at runtime =", process.env.DATABASE_URL);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
