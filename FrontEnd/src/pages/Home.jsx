import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import VideoGrid from "../components/VideoGrid";
import FilterButtons from "../components/FilterButtons";
import useFetch from "../hooks/useFetch";
import LoadingSpinner from "../components/LoadingSpinner";
import "../styles/Home.css";

const categories = ["All", "Music", "Gaming", "News", "Movies", "Technology"];

const Home = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);

  const selectedCategory = params.get("category") || "All";
  const searchTerm = params.get("search") || "";

 
  const {
    data: videos = [],
    loading,
    error,
  } = useFetch("/videos", {
    params: { category: selectedCategory, search: searchTerm },
  });

 
  const handleCategorySelect = (category) => {
    const query = new URLSearchParams();
    if (category && category !== "All") query.set("category", category);
    if (searchTerm) query.set("search", searchTerm);
    navigate(`/?${query.toString()}`);
  };

  
  const handleSelectVideo = (id) => navigate(`/video/${id}`);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error">❌ Error loading videos.</div>;

  return (
    <div className="home-container">
      {}
      <Sidebar
        categories={categories}
        activeCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />

      <main className="home-main">
        {}
        <FilterButtons
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={handleCategorySelect}
        />

        <div className="video-section">
          {videos.length > 0 ? (
            <VideoGrid
              videos={videos.map((v) => ({
                ...v,
                thumbnailUrl: v.thumbnailUrl || "/default-thumbnail.png",
                views: v.views || 0,
                channelName: v.channelName || "Unknown Channel",
              }))}
              onSelectVideo={handleSelectVideo}
            />
          ) : (
            <p className="no-videos">No videos found for this category.</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;
