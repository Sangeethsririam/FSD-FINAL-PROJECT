
import React, { useState } from "react";

const SearchBar = ({ onSearch = () => {} }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} style={{ flex: 1, display: "flex", gap: 8, maxWidth: 600 }}>
      <input
        type="text"
        placeholder="Search videos"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ flex: 1, padding: "8px 10px", borderRadius: 6, border: "1px solid #ddd" }}
      />
      <button type="submit" style={{ padding: "8px 14px", borderRadius: 6 }}>
        Search
      </button>
    </form>
  );
};

export default SearchBar;
