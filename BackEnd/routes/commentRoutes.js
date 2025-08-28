import express from "express";
import {
  addComment,
  getCommentsByVideo,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add a comment
router.post("/:videoId", protect, addComment);

// Get comments for a video
router.get("/:videoId", getCommentsByVideo);

// Update comment
router.put("/:id", protect, updateComment);

// Delete comment
router.delete("/:id", protect, deleteComment);

export default router;
