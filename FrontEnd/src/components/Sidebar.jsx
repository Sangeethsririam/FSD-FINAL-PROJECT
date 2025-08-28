
import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api"; 
import "./../styles/Sidebar.css";

const categories = ["All", "Music", "Gaming", "News", "Movies", "Technology"];

const Sidebar = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const active = params.get("category") || "All";

  const { user, login } = useAuth();

  const handleCreateChannel = async () => {
    try {
      const res = await api.post("/channels", {
        channelName: `${user.username || "My"}'s Channel`,
        description: "Welcome to my channel!",
        channelBanner: "https://placehold.co/1200x300", 
      });

     
      const updatedUser = { ...user, channelId: res.data._id };
      login(updatedUser);

      navigate(`/channel/${res.data._id}`);
    } catch (err) {
      console.error("Error creating channel:", err);
      alert("Failed to create channel. Try again.");
    }
  };

  return (
    <aside className="sidebar">
      {}
      {categories.map((cat) => (
        <button
          key={cat}
          className={`sidebar-btn ${active === cat ? "active" : ""}`}
          onClick={() => navigate(`/?category=${cat}`)}
        >
          {cat}
        </button>
      ))}

      {user && (
        <div className="sidebar-section">
          {user.channelId ? (
            <Link
              to={`/channel/${user.channelId}`}
              className="sidebar-btn channel-btn"
            >
              <i className="fas fa-user-circle"></i> My Channel
            </Link>
          ) : (
            <button
              className="sidebar-btn channel-btn"
              onClick={handleCreateChannel}
            >
              <i className="fas fa-plus-circle"></i> Create Channel
            </button>
          )}
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
