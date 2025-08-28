
import Video from "../models/Video.js";
import Channel from "../models/Channel.js";


const enrichVideo = async (idOrDoc, currentUserId = null) => {
  const video =
    typeof idOrDoc === "string"
      ? await Video.findById(idOrDoc)
          .populate({ path: "uploader", select: "username avatar" })
          .populate({ path: "channelId", select: "channelName subscribers" })
          .populate({
            path: "comments",
            populate: { path: "userId", select: "username avatar" },
          })
      : idOrDoc;

  if (!video) return null;
  const v = video.toObject ? video.toObject() : video;

  return {
    _id: v._id,
    title: v.title,
    description: v.description,
    videoUrl: v.videoUrl,
    thumbnailUrl: v.thumbnailUrl,
    category: v.category,
    views: v.views,
    createdAt: v.createdAt,

    uploaderName: v.uploader?.username || "Unknown",
    uploaderAvatar: v.uploader?.avatar || "/default-avatar.png",
    channelName: v.channelId?.channelName || "Unknown Channel",
    channelId: v.channelId?._id,

    likesCount: v.likes?.length || 0,
    dislikesCount: v.dislikes?.length || 0,
    liked: currentUserId ? v.likes?.includes(currentUserId) : false,
    disliked: currentUserId ? v.dislikes?.includes(currentUserId) : false,

    comments: (v.comments || []).map((c) => ({
      _id: c._id,
      text: c.text,
      createdAt: c.createdAt,
      user: c.userId?.username || "Anonymous",
      avatar: c.userId?.avatar || "/default-avatar.png",
    })),
  };
};


export const getVideos = async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = {};
    if (category && category !== "All") query.category = category;
    if (search) query.title = { $regex: search, $options: "i" };

    const videos = await Video.find(query)
      .sort({ createdAt: -1 })
      .populate({ path: "uploader", select: "username avatar" })
      .populate({ path: "channelId", select: "channelName subscribers" });

    const result = await Promise.all(
      videos.map((v) => enrichVideo(v, req.user?._id?.toString()))
    );
    res.json(result);
  } catch (err) {
    console.error("Get videos error:", err);
    res.status(500).json({ message: "Error fetching videos" });
  }
};


export const getVideoById = async (req, res) => {
  try {
    const video = await enrichVideo(req.params.id, req.user?._id?.toString());
    if (!video) return res.status(404).json({ message: "Video not found" });
    res.json(video);
  } catch (err) {
    console.error("Get video error:", err);
    res.status(500).json({ message: "Error fetching video" });
  }
};


export const createVideo = async (req, res) => {
  try {
    const { title, thumbnailUrl, videoUrl, description, channelId, category } = req.body;

    if (!title || !thumbnailUrl || !videoUrl || !channelId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newVideo = await Video.create({
      title,
      thumbnailUrl,
      videoUrl,
      description,
      channelId,
      uploader: req.user?._id,
      category,
    });


    await Channel.findByIdAndUpdate(channelId, {
      $addToSet: { videos: newVideo._id },
    });

    res.status(201).json(await enrichVideo(newVideo._id, req.user?._id?.toString()));
  } catch (err) {
    console.error("Create video error:", err);
    res.status(500).json({ message: "Error creating video" });
  }
};

// Update video
export const updateVideo = async (req, res) => {
  try {
    const allowed = ["title", "thumbnailUrl", "videoUrl", "description", "category"];
    const update = {};
    for (const k of allowed) if (k in req.body) update[k] = req.body[k];

    const video = await Video.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!video) return res.status(404).json({ message: "Video not found" });
    res.json(await enrichVideo(video._id, req.user?._id?.toString()));
  } catch (err) {
    console.error("Update video error:", err);
    res.status(500).json({ message: "Error updating video" });
  }
};

// Delete video
export const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    
    if (video.channelId) {
      await Channel.findByIdAndUpdate(video.channelId, {
        $pull: { videos: video._id },
      });
    }

    res.json({ message: "Video deleted" });
  } catch (err) {
    console.error("Delete video error:", err);
    res.status(500).json({ message: "Error deleting video" });
  }
};

// Add view
export const addView = async (req, res) => {
  try {
    await Video.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
    const updated = await Video.findById(req.params.id);
    if (!updated) return res.status(404).json({ message: "Video not found" });

    res.json(await enrichVideo(updated, req.user?._id?.toString()));
  } catch (err) {
    console.error("Add view error:", err);
    res.status(500).json({ message: "Error incrementing views" });
  }
};

// Like video
export const likeVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    const userId = req.user._id.toString();

    if (video.likes.includes(userId)) {
      video.likes.pull(userId);
    } else {
      video.likes.push(userId);
      video.dislikes.pull(userId);
    }

    await video.save();

    res.json({
      likesCount: video.likes.length,
      dislikesCount: video.dislikes.length,
      liked: video.likes.includes(userId),
      disliked: video.dislikes.includes(userId),
    });
  } catch (err) {
    console.error("Like error:", err);
    res.status(500).json({ message: "Error liking video" });
  }
};

// Dislike video
export const dislikeVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    const userId = req.user._id.toString();

    if (video.dislikes.includes(userId)) {
      video.dislikes.pull(userId);
    } else {
      video.dislikes.push(userId);
      video.likes.pull(userId);
    }

    await video.save();

    res.json({
      likesCount: video.likes.length,
      dislikesCount: video.dislikes.length,
      liked: video.likes.includes(userId),
      disliked: video.dislikes.includes(userId),
    });
  } catch (err) {
    console.error("Dislike error:", err);
    res.status(500).json({ message: "Error disliking video" });
  }
};
