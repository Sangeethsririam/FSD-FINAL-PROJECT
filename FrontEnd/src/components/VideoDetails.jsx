
import React from "react";
import { formatNumber } from "../utils/formatNumber";
import "../styles/VideoDetails.css";

const VideoDetails = ({ video, onLike, onDislike, setShowPopup }) => {
  if (!video) return null;

  return (
    <div className="video-details">
      {}
      <div className="player">
        <video
          src={video.videoUrl}
          controls
          playsInline
          controlsList="nodownload"
          preload="metadata"
          style={{ width: "100%", maxHeight: "60vh", background: "black" }}
        />
      </div>

      {}
      <div className="meta">
        <h2>{video.title}</h2>
        <div className="row">
          <span>{formatNumber(video.views ?? 0)} views</span>
          <div className="buttons">
            <button onClick={onLike}>👍 {formatNumber(video.likes || 0)}</button>
            <button onClick={onDislike}>👎 {formatNumber(video.dislikes || 0)}</button>
          </div>
        </div>
        <p className="desc">{video.description}</p>
        <div className="channel">
          <strong>{video.channelName || "Unknown Channel"}</strong>
          <span> • by {video.uploaderName || "Unknown"}</span>
        </div>
      </div>
    </div>
  );
};

export default VideoDetails;
