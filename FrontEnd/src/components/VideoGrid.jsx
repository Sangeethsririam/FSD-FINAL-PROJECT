
import React from "react";
import "../styles/VideoGrid.css";

const VideoGrid = ({ videos, onSelectVideo }) => {
  return (
    <div className="video-grid">
      {videos.map((video) => (
        <div
          key={video._id}
          className="video-card"
          onClick={() => onSelectVideo(video._id)}
        >
          {}
          <div className="thumbnail-wrapper">
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="thumbnail"
            />
            {video.duration && (
              <span className="duration-badge">{video.duration}</span>
            )}
          </div>

          {}
          <div className="video-info">
            <div className="channel-avatar">
              <img
                src={video.channelAvatar || "/default-avatar.png"}
                alt={video.channelName}
              />
            </div>
            <div className="text-info">
              <h4 className="title">{video.title}</h4>
              <p className="channel-name">{video.channelName}</p>
              <p className="meta">{video.views} views</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoGrid;
