require("dotenv").config();


const express = require("express");
const cors = require("cors");
const pool = require("./models/db");
const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const claimRoutes = require("./routes/claimRoutes");
require("dotenv").config();
const app = express();
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/claims", claimRoutes);
pool.connect()
  .then(() => console.log("PostgreSQL Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Campus Lost & Found API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
