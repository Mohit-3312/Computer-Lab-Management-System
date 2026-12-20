import mongoose from "mongoose";
import User from "./user.model.js";
import Lab from "./lab.model.js";

const partStatusEnum = ["active", "pending_repair", "under_repair"];

const facultyNoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User,
      required: true,
    },
  },
  { timestamps: true },
);

const computerSchema = new mongoose.Schema(
  {
    pcCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      required: true,
    },
    row: {
      type: Number,
      required: true,
      min: 1,
    },
    col: {
      type: Number,
      required: true,
      min: 1,
    },
    parts: {
      cpu: { type: String, enum: partStatusEnum, default: "active" },
      monitor: { type: String, enum: partStatusEnum, default: "active" },
      keyboard: { type: String, enum: partStatusEnum, default: "active" },
      mouse: { type: String, enum: partStatusEnum, default: "active" },
      lanCable: { type: String, enum: partStatusEnum, default: "active" },
    },
    facultyNotes: [facultyNoteSchema],
  },
  { timestamps: true },
);
//prevent two pc to occupy same space in same lab
computerSchema.index({ labId: 1, row: 1, col: 1 }, { unique: true });
export default mongoose.model("Compuer", computerSchema);
