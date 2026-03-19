const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const sequelize = require("./config/db");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(cors());
app.use(bodyParser.json());

app.use("/api", reviewRoutes);
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

sequelize.sync().then(() => {
  console.log("Database connected");

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});