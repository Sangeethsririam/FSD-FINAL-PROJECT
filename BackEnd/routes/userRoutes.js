
import express from "express";
import { registerUser, loginUser, getUserProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Auth routes
router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);

// ✅ Profile route
router.get("/profile", protect, getUserProfile);

export default router;
