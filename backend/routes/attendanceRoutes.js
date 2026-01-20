import express from "express";
import {
  markAttendance,
  updateAttendance,
  getAttendanceBySubjectAndDate,
  getStudentAttendanceSummary,
} from "../controllers/attendanceController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin/teacher endpoints
router.post("/", protect, adminOnly, markAttendance);
router.put("/:id", protect, adminOnly, updateAttendance);
router.get("/", protect, adminOnly, getAttendanceBySubjectAndDate);

// Student personal attendance
router.get("/student/me", protect, getStudentAttendanceSummary);

export default router;

