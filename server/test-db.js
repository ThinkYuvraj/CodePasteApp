import dotenv from "dotenv";
dotenv.config();
import dns from "dns";
import mongoose from "mongoose";

// Set Google DNS to bypass local ISP DNS SRV lookup block
try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
  console.log("Set Google DNS (8.8.8.8) for SRV lookup");
} catch (e) {
  console.log("DNS setServers failed:", e.message);
}

console.log("Testing connection to MongoDB Atlas...");
console.log("URI:", process.env.MONGODB_URI);

const testConnect = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("✅ DB CONNECTED SUCCESSFULLY! Host:", conn.connection.host);
    process.exit(0);
  } catch (err) {
    console.log("❌ DB Connection Error:", err.message);
    process.exit(0);
  }
};

testConnect();
