const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db=require("./server/config/database")
const path = require("path");
const eventRouter = require("./server/api/event.route");
const app = express();
const PORT = process.env.PORT;
app.use(cors());
app.use(express.json());
app.use("/server/uploads", express.static(path.join(__dirname, "server/uploads")));
app.use("/api/events", eventRouter);
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
