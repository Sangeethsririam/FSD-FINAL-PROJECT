import React from "react";
import { Link } from "react-router-dom";
import { formatNumber } from "../utils/formatNumber";
import "../styles/VideoCard.css";

const fallbackThumbnail = "https://picsum.photos/300/170?random=1";

const API_URL = import.meta.env.VITE_API_URL; // e.g. http://localhost:5000/api
const BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const VideoCard = ({ video }) => {
  if (!video) return null;


  const thumbnailSrc = video.thumbnailUrl
    ? (video.thumbnailUrl.startsWith("http")
        ? video.thumbnailUrl
        : `${BACKEND_ORIGIN}${video.thumbnailUrl}`)
    : fallbackThumbnail;

  return (
    <div className="video-card">
      {}
      <Link to={`/video/${video._id}`} className="thumbnail-wrapper">
        <img
          src={thumbnailSrc}
          alt={video.title || "Untitled"}
          className="thumbnail"
          onError={(e) => (e.target.src = fallbackThumbnail)}
        />
        {}
        {video.duration && (
          <span className="duration-badge">{video.duration}</span>
        )}
      </Link>

      {}
      <div className="video-info">
        {video.uploaderAvatar && (
          <div className="channel-avatar">
            <img
              src={video.uploaderAvatar}
              alt={video.channelName || "Channel"}
            />
          </div>
        )}
        <div className="text-info">
          <h3 className="title">{video.title || "Untitled"}</h3>
          <p className="channel-name">{video.channelName || "Unknown Channel"}</p>
          <p className="meta">
            {formatNumber(video.views ?? 0)} views •{" "}
            {new Date(video.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
