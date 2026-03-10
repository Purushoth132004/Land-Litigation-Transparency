const express = require("express");
const cors = require("cors");
require("dotenv").config();

const searchRoutes = require("./routes/searchRoutes");
const adminRoutes = require("./routes/adminRoutes");
const landRoutes = require("./routes/landRoutes");
const villageRoutes = require("./routes/villageRoutes");
const litigationRoutes = require("./routes/litigationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api",searchRoutes);
app.use("/api", landRoutes);
app.use("/api", villageRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api", litigationRoutes);

app.get("/",(req,res)=>{
  res.send("Land Litigation Backend Running");
});

app.listen(process.env.PORT,()=>{
  console.log(`Server running on port ${process.env.PORT}`);
});