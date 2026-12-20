import mongoose from "mongoose";
import Compuet from "./computer.model.js";
import Lab from "./lab.model.js";
import User from "./user.model.js";

const ticketSchema = new mongoose.Schema(
  {
    computerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Computer",
      required: true,
    },
    labId: {
      type: mongoose.Schema.Types,
      ObjectId,
      ref: "Lab",
      required: true,
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    faultyFart: {
      type: String,
      enum: ["cpu", "monitor", "keyboard", "mouse", "lanCable"],
      required: true,
    },
    description: {
      typr: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "under_repair", "resolved", "cancelled"],
      default: "pending",
    },
    resolutionNote: {
      type: STring,
      default: "",
      trim: true,
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: "null",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Ticket", ticketSchema);
