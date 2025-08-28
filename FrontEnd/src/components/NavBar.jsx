
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./../styles/Navbar.css";

const NavBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      navigate(`/?search=${searchTerm}`);
    }
  };

  const defaultAvatar =
    "https://lh3.googleusercontent.com/a-/AOh14Gix_defaultAvatar";

  return (
    <nav className="navbar">
      {}
      <div className="logo" onClick={() => navigate("/")}>
        <img src="/youtube-logo.png" alt="YouTube" className="logo-img" />
        <span className="logo-text">YouTube</span>
      </div>

      {}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      {}
      <div className="right-icons">
        {!user ? (
          <button className="signin-btn" onClick={() => navigate("/login")}>
            Sign in
          </button>
        ) : (
          <div className="user-menu">
            <img
              src={user.avatar || defaultAvatar}
              alt="avatar"
              className="avatar"
              onClick={() => navigate("/profile")}
            />
            <button
              className="logout-btn"
              onClick={() => setShowLogoutPopup(true)}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {}
      {showLogoutPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <p>Are you sure you want to logout?</p>
            <div className="popup-buttons">
              <button
                className="cancel-btn"
                onClick={() => setShowLogoutPopup(false)}
              >
                Cancel
              </button>
              <button
                className="confirm-btn"
                onClick={() => {
                  logout();
                  setShowLogoutPopup(false);
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
