import mongoose from "mongoose";
import dns from "dns";

// Configure DNS to bypass local Windows/ISP SRV lookup blocks
try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (err) {
  console.warn("Could not set custom DNS servers:", err.message);
}

const connectDB = async () => {
  try {
    let uri =
      process.env.MONGODB_URI ||
      "mongodb+srv://thinkyuvraj_db_user:zezTwM63CTJFRYwI@cluster0.je3hzez.mongodb.net/codepaste?retryWrites=true&w=majority&appName=Cluster0";

    // Replace placeholders if present
    if (uri.includes("<db_username>")) {
      uri = uri.replace("<db_username>", process.env.DB_USERNAME || "thinkyuvraj_db_user");
    }
    if (uri.includes("<db_password>")) {
      uri = uri.replace("<db_password>", process.env.DB_PASSWORD || "zezTwM63CTJFRYwI");
    }

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`✅ MongoDB Connected Successfully to Cluster: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`⚠️ MongoDB Connection Warning: ${error.message}`);
    console.warn("Server running with API fallback to memory/local storage mode.");
    return false;
  }
};

export default connectDB;
