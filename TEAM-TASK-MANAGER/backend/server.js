require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

connectDB();

const app = express();
const port =process.env.PORT || 5000;
app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/projects", require("./routes/projects"));
app.use("/api/tasks", require("./routes/tasks"));


app.listen(port ,() => {
  console.log("Server running",port);
});