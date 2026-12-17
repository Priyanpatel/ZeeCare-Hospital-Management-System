import mongoose from "mongoose";
import * as dns from "node:dns";

export const dbConnection = () => {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName:  "hospital_management",
    })
    .then(() => {
      console.log("Connected to database!");
    })
    .catch((err) => {
      console.log("Some error occured while connecting to database:", err);
    });
};
