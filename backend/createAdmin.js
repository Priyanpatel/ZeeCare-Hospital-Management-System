import mongoose from "mongoose";
import { config } from "dotenv";
import { User } from "./models/userSchema.js";
import * as dns from "node:dns";

config({ path: "./config.env" });

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "hospital_management",
    });

    console.log("MongoDB Connected!");

    const existingAdmin = await User.findOne({ role: "Admin" });

    if (existingAdmin) {
      console.log("Admin already exists!");
      return;
    }

    const admin = await User.create({
      firstName: "Admin",
      lastName: "User",
      email: "admin@example.com",
      phone: "12345678901",
      nic: "1234567890123",
      dob: new Date("1995-01-01"),
      gender: "Male",
      password: "Admin@12345",
      role: "Admin",
    });

    console.log("Admin created successfully!");
    console.log("Email:", admin.email);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();