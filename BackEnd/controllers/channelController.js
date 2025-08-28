
import Channel from "../models/Channel.js";
import Video from "../models/Video.js";


export const createChannel = async (req, res) => {
  try {
    const { channelName, description } = req.body;
    const userId = req.user._id;

    if (!channelName) {
      return res.status(400).json({ message: "Channel name is required" });
    }


    const existing = await Channel.findOne({ channelName, owner: userId });
    if (existing) {
      return res.status(400).json({ message: "You already have a channel with this name" });
    }

    const channel = new Channel({
      channelName,
      description,
      owner: userId,
      subscribers: [],
      videos: [],
    });

    await channel.save();

    res.status(201).json({
      _id: channel._id,
      channelName: channel.channelName,
      description: channel.description,
      owner: channel.owner,
      subscribersCount: 0,
    });
  } catch (err) {
    console.error("Create channel error:", err);
    res.status(500).json({ message: "Failed to create channel. Try again." });
  }
};


export const getChannelById = async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id).populate("videos");
    if (!channel) return res.status(404).json({ message: "Channel not found" });

    res.json({
      _id: channel._id,
      channelName: channel.channelName,
      description: channel.description,
      owner: channel.owner,
      subscribersCount: channel.subscribers.length,
      videos: channel.videos,
    });
  } catch (err) {
    console.error("Get channel error:", err);
    res.status(500).json({ message: "Error fetching channel" });
  }
};


export const toggleSubscribe = async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const channel = await Channel.findById(req.params.id);

    if (!channel) return res.status(404).json({ message: "Channel not found" });

    if (channel.subscribers.includes(userId)) {
      // Unsubscribe
      channel.subscribers = channel.subscribers.filter(id => id.toString() !== userId);
    } else {
      // Subscribe
      channel.subscribers.push(userId);
    }

    await channel.save();

    res.json({
      _id: channel._id,
      channelName: channel.channelName,
      subscribersCount: channel.subscribers.length,
      subscribed: channel.subscribers.includes(userId),
    });
  } catch (err) {
    console.error("Subscribe error:", err);
    res.status(500).json({ message: "Error toggling subscription" });
  }
};


export const updateChannel = async (req, res) => {
  try {
    const allowed = ["channelName", "description"];
    const update = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) update[key] = req.body[key];
    }

    const channel = await Channel.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!channel) return res.status(404).json({ message: "Channel not found" });

    res.json({
      _id: channel._id,
      channelName: channel.channelName,
      description: channel.description,
      subscribersCount: channel.subscribers.length,
    });
  } catch (err) {
    console.error("Update channel error:", err);
    res.status(500).json({ message: "Error updating channel" });
  }
};


export const deleteChannel = async (req, res) => {
  try {
    const channel = await Channel.findByIdAndDelete(req.params.id);
    if (!channel) return res.status(404).json({ message: "Channel not found" });

    // Optional: delete videos under this channel
    await Video.deleteMany({ channelId: channel._id });

    res.json({ message: "Channel deleted" });
  } catch (err) {
    console.error("Delete channel error:", err);
    res.status(500).json({ message: "Error deleting channel" });
  }
};
