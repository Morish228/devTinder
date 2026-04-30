const express = require("express");
const connectDB = require("./config/dataBase.js");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dns = require("dns");

const authRouter = require("./routes/auth.routes.js");
const profileRouter = require("./routes/profile.routes.js");
const requestRouter = require("./routes/request.routes.js");
const userRouter = require("./routes/user.routes.js");

dns.setDefaultResultOrder("ipv4first");

const app = express();

// 🔥 Middlewares
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://16.171.197.215", // your frontend URL
    credentials: true,
  })
);

// 🔥 Routes
app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

// test route
app.get("/test", (req, res) => {
  return res.status(200).send("hellooo");
});

// 🔥 Start server ONLY after DB connects
const startServer = async () => {
  try {
    await connectDB();

    app.listen(3000, () => {
      console.log("🚀 Server running on port 3000");
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
  }
};

startServer();