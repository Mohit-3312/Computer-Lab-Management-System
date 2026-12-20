import mongoose from "mongoose";

const labShcema = new mongoose.Schema(
  {
    labNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trip: true,
    },
    floor: {
      type: String,
      default: "1st Floot - Left Wing",
    },
    rows: {
      type: Number,
      default: 4,
    },
    cols: {
      type: Number,
      default: 8,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Lab", labShcema);
