import express from "express";
import {
  getVideos,
  getVideoById,
  createVideo,
  updateVideo,
  deleteVideo,
  likeVideo,
  dislikeVideo,
  addView,
} from "../controllers/videoController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.get("/", getVideos);             // Get all videos
router.get("/:id", getVideoById);       // Get single video
router.put("/:id/view", addView);       // Increment views


router.post("/", protect, createVideo);       // Upload a new video
router.put("/:id", protect, updateVideo);     // Update video
router.delete("/:id", protect, deleteVideo);  // Delete video
router.put("/:id/like", protect, likeVideo);  // Like a video
router.put("/:id/dislike", protect, dislikeVideo); // Dislike a video

export default router;
