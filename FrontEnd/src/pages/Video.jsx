import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import { formatNumber } from "../utils/formatNumber";
import "../styles/VideoDetails.css";

const normalizeVideo = (raw = {}) => {
  
  const likesCount =
    raw.likesCount ??
    (Array.isArray(raw.likes) ? raw.likes.length : raw.likesCount ?? 0);

  const dislikesCount =
    raw.dislikesCount ??
    (Array.isArray(raw.dislikes) ? raw.dislikes.length : raw.dislikesCount ?? 0);

  
  const subscribersCount =
    raw.subscribersCount ??
    raw.subscribers ??
    (raw.channel?.subscribersCount ??
      (Array.isArray(raw.channel?.subscribers)
        ? raw.channel.subscribers.length
        : 0));

  return {
    _id: raw._id,
    title: raw.title,
    description: raw.description,
    videoUrl: raw.videoUrl, 
    thumbnailUrl: raw.thumbnailUrl,
    category: raw.category,
    views: raw.views ?? 0,
    createdAt: raw.createdAt,

    uploaderName: raw.uploaderName ?? raw.uploader?.username ?? "Unknown",
    uploaderAvatar: raw.uploaderAvatar ?? raw.uploader?.avatar ?? "/default-avatar.png",
    channelName: raw.channelName ?? raw.channel?.channelName ?? "Unknown Channel",
    channelId: raw.channelId ?? raw.channel?._id,

    // interaction
    likesCount,
    dislikesCount,
    liked: !!raw.liked,
    disliked: !!raw.disliked,

    // subscription
    subscribersCount,
    subscribed: !!(raw.subscribed ?? raw.isSubscribed),
  };
};

const Video = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [video, setVideo] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // Load video + comments + some recommended
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        setLoading(true);
        setPageError("");

        const [videoRes, commentsRes, recRes] = await Promise.all([
          api.get(`/videos/${id}`),
          api.get(`/comments/${id}`), 
          api.get(`/videos`),
        ]);

        if (!mounted) return;

        const normalized = normalizeVideo(videoRes.data);
        setVideo(normalized);

        
        api.put(`/videos/${id}/view`).catch(() => {});

        setComments(
          (Array.isArray(commentsRes.data) ? commentsRes.data : []).map((c) => ({
            _id: c._id,
            user: c.user?.username ?? c.userId?.username ?? "Anonymous",
            avatar: c.user?.avatar ?? c.userId?.avatar ?? "/default-avatar.png",
            text: c.text,
            createdAt: c.createdAt,
          }))
        );

        const full = Array.isArray(recRes.data) ? recRes.data : [];
        setRecommended(
          full
            .filter((v) => v._id !== id)
            .slice(0, 10)
            .map((v) =>
              normalizeVideo({
                ...v,
                
              })
            )
        );
      } catch (err) {
        console.error("Error loading video:", err);
        setPageError("Failed to load video. Please try again.");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  const requireAuth = () => {
    if (!user) {
      setShowPopup(true);
      return false;
    }
    return true;
  };

  const like = async () => {
    if (!requireAuth() || !video) return;
    try {
      const res = await api.put(`/videos/${id}/like`);
      
      const data = normalizeVideo({ ...video, ...res.data });
      setVideo((prev) => ({
        ...prev,
        likesCount: data.likesCount,
        dislikesCount: data.dislikesCount,
        liked: data.liked,
        disliked: data.disliked,
      }));
    } catch (e) {
      console.error("Like error:", e);
    }
  };

  const dislike = async () => {
    if (!requireAuth() || !video) return;
    try {
      const res = await api.put(`/videos/${id}/dislike`);
      const data = normalizeVideo({ ...video, ...res.data });
      setVideo((prev) => ({
        ...prev,
        likesCount: data.likesCount,
        dislikesCount: data.dislikesCount,
        liked: data.liked,
        disliked: data.disliked,
      }));
    } catch (e) {
      console.error("Dislike error:", e);
    }
  };

  const toggleSubscribe = async () => {
    if (!requireAuth() || !video?.channelId) return;
    try {
      const res = await api.put(`/channels/${video.channelId}/subscribe`);
      // Backend may return { subscribers } or { subscribersCount }
      const newCount =
        res.data?.subscribersCount ??
        res.data?.subscribers ??
        video.subscribersCount ??
        0;

      const newSubscribed =
        res.data?.subscribed ??
        // toggle fallback if backend doesn’t return boolean
        !video.subscribed;

      setVideo((prev) => ({
        ...prev,
        subscribersCount: newCount,
        subscribed: newSubscribed,
      }));
    } catch (e) {
      console.error("Subscribe error:", e);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!requireAuth()) return;
    if (!newComment.trim()) return;

    try {
      const res = await api.post(`/comments/${id}`, { text: newComment.trim() });
      const c = res.data;
      setComments((prev) => [
        {
          _id: c._id,
          user: c.user?.username ?? c.userId?.username ?? user?.username ?? "You",
          avatar: c.user?.avatar ?? c.userId?.avatar ?? "/default-avatar.png",
          text: c.text,
          createdAt: c.createdAt,
        },
        ...prev,
      ]);
      setNewComment("");
    } catch (err) {
      console.error("Add comment error:", err);
    }
  };

  if (loading) {
    return (
      <div className="video-page" style={{ padding: 24 }}>
        <p style={{ color: "white" }}>Loading…</p>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="video-page" style={{ padding: 24 }}>
        <p style={{ color: "white" }}>{pageError || "Video not found."}</p>
      </div>
    );
  }

  return (
    <div className="video-page">
      <div className="video-main">
        <div className="player">
          {video.videoUrl ? (
            <video
              src={video.videoUrl}
              controls
              playsInline
              controlsList="nodownload"
              preload="metadata"
              style={{ width: "100%", maxHeight: "60vh", background: "black" }}
            />
          ) : (
            <p style={{ color: "white" }}>⚠️ Video URL missing.</p>
          )}
        </div>

        <div className="meta">
          <h2>{video.title}</h2>
          <div className="row">
            <span>{formatNumber(video.views ?? 0)} views</span>
            <div className="buttons">
              <button onClick={like} className={video.liked ? "active-btn" : ""}>
                👍 {formatNumber(video.likesCount || 0)}
              </button>
              <button onClick={dislike} className={video.disliked ? "active-btn" : ""}>
                👎 {formatNumber(video.dislikesCount || 0)}
              </button>
            </div>
          </div>
          <p className="desc">{video.description}</p>
          <div className="channel">
            <strong>{video.channelName || "Unknown Channel"}</strong>
            <span> • by {video.uploaderName || "Unknown"}</span>
            <button onClick={toggleSubscribe} className="subscribe-btn">
              {video.subscribed ? "Unsubscribe" : "Subscribe"} (
              {formatNumber(video.subscribersCount || 0)})
            </button>
          </div>
        </div>

        <div className="comments">
          <h3>Comments</h3>
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <input
              type="text"
              placeholder="Add a comment…"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button type="submit">Post</button>
          </form>

          <div className="comment-list">
            {comments.map((c) => (
              <div key={c._id} className="comment-item">
                <img
                  className="avatar"
                  src={c.avatar || "/default-avatar.png"}
                  alt={c.user}
                />
                <div className="comment-body">
                  <strong>{c.user || "Anonymous"}</strong>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="video-sidebar">
        <h3>Recommended</h3>
        {recommended.map((v) => (
          <div
            key={v._id}
            className="recommended-card"
            onClick={() => navigate(`/video/${v._id}`)}
          >
            <img src={v.thumbnailUrl} alt={v.title} />
            <div className="info">
              <p className="title">{v.title}</p>
              <p className="meta">{v.channelName}</p>
            </div>
          </div>
        ))}
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <p>You’re not logged in.</p>
            <div className="popup-buttons">
              <button onClick={() => setShowPopup(false)}>Cancel</button>
              <button onClick={() => navigate("/login")}>Login</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Video;
