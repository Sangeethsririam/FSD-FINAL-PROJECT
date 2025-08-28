
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Video from "../models/Video.js";
import User from "../models/User.js";
import Channel from "../models/Channel.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

   
    await Video.deleteMany();
    await Channel.deleteMany();
    await User.deleteMany();

    
    const users = await User.insertMany([
      {
        username: "JohnDoe",
        email: "john@example.com",
        password: "hashedPassword123", 
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      {
        username: "MusicLover",
        email: "music@example.com",
        password: "hashedPassword123",
        avatar: "https://i.pravatar.cc/150?img=2",
      },
      {
        username: "GamerX",
        email: "gamer@example.com",
        password: "hashedPassword123",
        avatar: "https://i.pravatar.cc/150?img=3",
      },
    ]);

    const channels = await Channel.insertMany([
      {
        channelName: "Code with John",
        owner: users[0]._id,
        description: "Tech tutorials and coding fun",
        subscribers: 1200,
      },
      {
        channelName: "Vibe Music",
        owner: users[1]._id,
        description: "Top music hits and mixes",
        subscribers: 5200,
      },
      {
        channelName: "Pro Gamer",
        owner: users[2]._id,
        description: "Gaming highlights and walkthroughs",
        subscribers: 3400,
      },
    ]);

    // Video URL's
    const videoUrls = [
      "https://www.w3schools.com/html/mov_bbb.mp4",
      "https://media.w3.org/2010/05/sintel/trailer.mp4",
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      "https://media.w3.org/2010/05/video/movie_300.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    ];

    // === Dummy thumbnails ===
    const thumbnails = Array.from({ length: videoUrls.length }).map(
      (_, i) => `https://picsum.photos/300/170?random=${i + 1}`
    );

    // === Videos ===
    const allVideos = videoUrls.map((url, i) => {
      const userIndex = i % users.length;
      const channelIndex = i % channels.length;

      return {
        title: `Sample Video ${i + 1}`,
        thumbnailUrl: thumbnails[i],
        videoUrl: url,
        description: `This is demo video #${i + 1} for testing the YouTube clone UI.`,
        category:
          i % 3 === 0 ? "Technology" : i % 3 === 1 ? "Music" : "Gaming",
        channelId: channels[channelIndex]._id,
        uploader: users[userIndex]._id,
        views: Math.floor(Math.random() * 50000),
        likes: Math.floor(Math.random() * 2000),
        dislikes: Math.floor(Math.random() * 200),
      };
    });

    await Video.insertMany(allVideos);

    console.log(`✅ Database seeded with ${allVideos.length} videos`);
    process.exit();
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
};

seedData();
