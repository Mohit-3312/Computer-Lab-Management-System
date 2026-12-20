import mongoose from "mongoose";

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log("connection suucessfully:", conn.connection.host);
  } catch (error) {
    console.log("error while connecting to the databse", error);
  }
}

export default connectDB;
