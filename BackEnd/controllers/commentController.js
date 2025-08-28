
import Comment from "../models/Comment.js";
import Video from "../models/Video.js";


export const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const { videoId } = req.params;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    const newComment = new Comment({
      userId: req.user._id,
      videoId,
      text: text.trim(),
    });

    const savedComment = await newComment.save();


    video.comments = video.comments || [];
    video.comments.push(savedComment._id);
    await video.save();


    const populated = await savedComment.populate("userId", "username avatar");


    res.status(201).json({
      _id: populated._id,
      text: populated.text,
      createdAt: populated.createdAt,
      userId: populated.userId._id,
      user: populated.userId.username,
      avatar: populated.userId.avatar,
    });
  } catch (error) {
    console.error("Add comment error:", error.message);
    res.status(500).json({ message: "Error adding comment" });
  }
};


export const getCommentsByVideo = async (req, res) => {
  try {
    const { videoId } = req.params;
    const comments = await Comment.find({ videoId })
      .populate("userId", "username avatar")
      .sort({ createdAt: -1 });

    
    const out = comments.map((c) => ({
      _id: c._id,
      text: c.text,
      createdAt: c.createdAt,
      userId: c.userId?._id,
      user: c.userId?.username || "Anonymous",
      avatar: c.userId?.avatar || null,
    }));

    res.json(out);
  } catch (error) {
    console.error("Get comments error:", error.message);
    res.status(500).json({ message: "Error fetching comments" });
  }
};


export const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (req.body.text && req.body.text.trim()) {
      comment.text = req.body.text.trim();
      comment.edited = true;
    }

    const updated = await comment.save();
    res.json(updated);
  } catch (error) {
    console.error("Update comment error:", error.message);
    res.status(500).json({ message: "Error updating comment" });
  }
};


export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Comment.findByIdAndDelete(req.params.id);
   
    await Video.findByIdAndUpdate(comment.videoId, { $pull: { comments: comment._id } });

    res.json({ message: "Comment deleted" });
  } catch (error) {
    console.error("Delete comment error:", error.message);
    res.status(500).json({ message: "Error deleting comment" });
  }
};
