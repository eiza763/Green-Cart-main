import mongoose from "mongoose";
import dns from "dns";

// Some local/ISP DNS resolvers fail to return the MongoDB Atlas SRV record
// (querySrv ENODATA). Force a public resolver so the +srv lookup succeeds.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () =>
      console.log("Database Connected")
    );
    // The database name is already part of MONGODB_URI (…/GREEN-CART?…),
    // so connect with the URI as-is instead of appending a path after the
    // query string (which produced a malformed connection string).
    await mongoose.connect(process.env.MONGODB_URI);
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDB;