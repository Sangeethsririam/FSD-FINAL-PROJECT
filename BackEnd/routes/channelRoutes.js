import express from "express";
import {
  createChannel,
  getChannelById,
  updateChannel,
  deleteChannel,
  toggleSubscribe,
} from "../controllers/channelController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// Create a new channel (protected)
router.post("/", protect, createChannel);

// Get channel details by ID (public)
router.get("/:id", getChannelById);

// Update channel by ID (protected – only owner should do this)
router.put("/:id", protect, updateChannel);

// Delete channel by ID (protected – only owner should do this)
router.delete("/:id", protect, deleteChannel);

// Subscribe/unsubscribe from a channel (protected)
router.put("/:id/subscribe", protect, toggleSubscribe);

export default router;
