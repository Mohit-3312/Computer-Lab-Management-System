import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/user.model.js";
import Lab from "./models/lab.model.js";
import Computer from "./models/computer.model.js";

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding...");

    // 1. Clear existing data so re-running won't duplicate anything
    await Computer.deleteMany({});
    await Lab.deleteMany({});
    await User.deleteMany({ role: "admin" });

    // 2. Create 1 Central Admin
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await User.create({
      name: "Central Admin",
      email: "admin@college.edu",
      password: hashedPassword,
      role: "admin",
      idNumber: "ADMIN-001",
    });

    // 3. Create 6 Labs + 32 PCs (4x8) in each = 192 PCs
    for (let labNum = 1; labNum <= 6; labNum++) {
      const lab = await Lab.create({
        labNumber: labNum,
        name: `Lab ${labNum}`,
        floor: "1st Floor - Left Wing",
        rows: 4,
        cols: 8,
      });

      const pcs = [];
      let pcCounter = 1;

      for (let row = 1; row <= 4; row++) {
        for (let col = 1; col <= 8; col++) {
          const pcNum = String(pcCounter).padStart(2, "0");
          pcs.push({
            pcCode: `L${labNum}-PC${pcNum}`, // e.g., L1-PC01 ... L6-PC32
            labId: lab._id,
            row,
            col,
          });
          pcCounter++;
        }
      }

      await Computer.insertMany(pcs);
    }

    console.log("Done! Seeded: 1 Admin, 6 Labs, 192 PCs.");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedDB();
