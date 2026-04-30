const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://MorishNarang:Jatt123@firstcluster.dh9by5e.mongodb.net/DevTinderdb"
    );

    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // stop app if DB fails
  }
};

module.exports = connectDB;