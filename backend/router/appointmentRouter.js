
import express from "express";
import {
  deleteAppointment,
  getAllAppointments,
  getMyAppointments,
  postAppointment,
  updateAppointmentStatus,
  cancelMyAppointment,
} from "../controller/appointmentController.js";

import {
  isAdminAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.post("/post", isPatientAuthenticated, postAppointment);

router.get("/getall", isAdminAuthenticated, getAllAppointments);

router.get("/myappointments", isPatientAuthenticated, getMyAppointments);

// Patient can cancel their own appointment
router.delete("/cancel/:id", isPatientAuthenticated, cancelMyAppointment);

// Admin routes
router.put("/update/:id", isAdminAuthenticated, updateAppointmentStatus);

router.delete("/delete/:id", isAdminAuthenticated, deleteAppointment);

export default router;
