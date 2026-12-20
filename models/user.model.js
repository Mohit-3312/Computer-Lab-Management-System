import mongoose from "mongoose";
import Lab from "./lab.model.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["studnet", "faculty", "admin"],
      default: "student",
    },
    idNumber: {
      type: String,
      required: true,
      unique: true,
      tri: true,
    },
    assignedLab: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
