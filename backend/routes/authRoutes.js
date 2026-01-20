import express from "express";
import { login, registerAdmin } from "../controllers/authController.js";

const router = express.Router();

// Register admin/teacher
router.post("/register", registerAdmin);

// Login (admin + student)
router.post("/login", login);

export default router;

