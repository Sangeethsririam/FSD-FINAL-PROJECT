import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Channel.css";

const Channel = () => {
  const { channelId } = useParams();
  const navigate = useNavigate();


  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(!!channelId);
  const [error, setError] = useState("");

  const [createForm, setCreateForm] = useState({
    channelName: "",
    description: "",
    channelBanner: "",
  });

 
  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    thumbnailUrl: "",
    videoUrl: "",
    category: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);


  useEffect(() => {
    const load = async () => {
      if (!channelId) return;
      setLoading(true);
      setError("");
      try {
        const res = await api.get(`/channels/${channelId}`);
        setChannel(res.data);
        const channelVideos = Array.isArray(res.data.videos) ? res.data.videos : [];
        setVideos(channelVideos);
      } catch (e) {
        console.error("Load channel error:", e);
        setError("Failed to load channel.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [channelId]);


  const onCreateChange = (e) => {
    const { name, value } = e.target;
    setCreateForm((f) => ({ ...f, [name]: value }));
  };

  const onVideoChange = (e) => {
    const { name, value } = e.target;
    setVideoForm((f) => ({ ...f, [name]: value }));
  };

 
  const handleCreateChannel = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
     
      const createRes = await api.post("/channels", {
        channelName: createForm.channelName.trim(),
        description: createForm.description.trim(),
        channelBanner: createForm.channelBanner.trim(),
      });

      const newChannel = createRes.data;
      setChannel(newChannel);

      
      const hasMinimumVideoFields =
        videoForm.title.trim() &&
        videoForm.thumbnailUrl.trim() &&
        videoForm.videoUrl.trim();

      if (hasMinimumVideoFields) {
        try {
          setUploading(true);
          const videoRes = await api.post("/videos", {
            title: videoForm.title.trim(),
            description: videoForm.description.trim(),
            thumbnailUrl: videoForm.thumbnailUrl.trim(),
            videoUrl: videoForm.videoUrl.trim(),
            category: videoForm.category.trim(),
            channelId: newChannel._id, 
          });

      
          setVideos((prev) => [videoRes.data, ...prev]);

         
          setVideoForm({
            title: "",
            description: "",
            thumbnailUrl: "",
            videoUrl: "",
            category: "",
          });
        } catch (err) {
          console.error("First video upload failed:", err);
          
          alert("Channel created, but uploading the first video failed.");
        } finally {
          setUploading(false);
        }
      }

  
      navigate(`/channel/${newChannel._id}`);
    } catch (err) {
      console.error("Create channel failed:", err);
      alert("Failed to create channel. Try again.");
    } finally {
      setSubmitting(false);
    }
  };


  const handleUploadVideo = async (e) => {
    e.preventDefault();
    if (!channel?._id) {
      alert("Please create a channel first.");
      return;
    }
    if (!videoForm.title || !videoForm.thumbnailUrl || !videoForm.videoUrl) {
      alert("Title, Thumbnail URL, and Video URL are required.");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const res = await api.post("/videos", {
        ...videoForm,
        title: videoForm.title.trim(),
        thumbnailUrl: videoForm.thumbnailUrl.trim(),
        videoUrl: videoForm.videoUrl.trim(),
        description: videoForm.description.trim(),
        category: videoForm.category.trim(),
        channelId: channel._id, 
      });

      setVideos((prev) => [res.data, ...prev]);
      setVideoForm({
        title: "",
        description: "",
        thumbnailUrl: "",
        videoUrl: "",
        category: "",
      });
    } catch (e2) {
      console.error("Upload video failed:", e2);
      alert("Failed to upload video. Please check fields and try again.");
    } finally {
      setUploading(false);
    }
  };


  const handleDelete = async (videoId) => {
    if (!window.confirm("Delete this video?")) return;
    try {
      await api.delete(`/videos/${videoId}`);
      setVideos((prev) => prev.filter((v) => v._id !== videoId));
    } catch (e) {
      console.error("Delete video failed:", e);
      alert("Failed to delete video.");
    }
  };

  
  if (loading) return <p style={{ padding: 16 }}>Loading…</p>;


  if (!channel) {
    return (
      <div className="channel-page">
        <h2>Create Your Channel</h2>
        <form className="channel-form" onSubmit={handleCreateChannel}>
          <label>
            Channel Name*
            <input
              name="channelName"
              value={createForm.channelName}
              onChange={onCreateChange}
              placeholder="My Awesome Channel"
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={createForm.description}
              onChange={onCreateChange}
              placeholder="What is your channel about?"
            />
          </label>

          <label>
            Banner URL
            <input
              name="channelBanner"
              value={createForm.channelBanner}
              onChange={onCreateChange}
              placeholder="https://…/banner.png"
            />
          </label>

          <div className="divider" />

          <h3>Optional: Upload your first video now</h3>
          <div className="video-form">
            <label>
              Title
              <input
                name="title"
                value={videoForm.title}
                onChange={onVideoChange}
                placeholder="My First Video"
              />
            </label>

            <label>
              Thumbnail URL
              <input
                name="thumbnailUrl"
                value={videoForm.thumbnailUrl}
                onChange={onVideoChange}
                placeholder="https://…/thumb.jpg"
              />
            </label>

            <label>
              Video URL
              <input
                name="videoUrl"
                value={videoForm.videoUrl}
                onChange={onVideoChange}
                placeholder="https://…/video.mp4"
              />
            </label>

            <label>
              Category
              <input
                name="category"
                value={videoForm.category}
                onChange={onVideoChange}
                placeholder="Education, Music, …"
              />
            </label>

            <label>
              Description
              <textarea
                name="description"
                value={videoForm.description}
                onChange={onVideoChange}
                placeholder="Tell viewers about this video"
              />
            </label>
          </div>

          <button type="submit" disabled={submitting || uploading}>
            {submitting ? "Creating Channel…" : "Create Channel"}
            {uploading ? " + Uploading Video…" : ""}
          </button>
        </form>
      </div>
    );
  }

 
  return (
    <div className="channel-page">
      <h2>{channel.channelName}</h2>
      {channel.description ? <p>{channel.description}</p> : null}
      {error && <p className="error">{error}</p>}

      <div className="upload-card">
        <h3>Upload a new video</h3>
        <form onSubmit={handleUploadVideo} className="video-form">
          <label>
            Title*
            <input
              name="title"
              value={videoForm.title}
              onChange={onVideoChange}
              required
            />
          </label>

          <label>
            Thumbnail URL* 
            <input
              name="thumbnailUrl"
              value={videoForm.thumbnailUrl}
              onChange={onVideoChange}
              required
            />
          </label>

          <label>
            Video URL*
            <input
              name="videoUrl"
              value={videoForm.videoUrl}
              onChange={onVideoChange}
              required
            />
          </label>

          <label>
            Category
            <input
              name="category"
              value={videoForm.category}
              onChange={onVideoChange}
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={videoForm.description}
              onChange={onVideoChange}
            />
          </label>

          <button type="submit" disabled={uploading}>
            {uploading ? "Uploading…" : "Upload Video"}
          </button>
        </form>
      </div>

      <div className="videos-grid">
        <h3>Your Videos</h3>
        {videos.length === 0 && <p>No videos yet.</p>}
        <div className="video-list">
          {videos.map((v) => (
            <div key={v._id} className="video-card">
              <img src={v.thumbnailUrl} alt={v.title} />
              <div className="video-meta">
                <h4>{v.title}</h4>
                <p>{v.category}</p>
              </div>
              <div className="video-actions">
                <button onClick={() => navigate(`/video/${v._id}`)}>Open</button>
                <button onClick={() => handleDelete(v._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Channel;
