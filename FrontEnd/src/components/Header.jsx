
import React, { useContext } from "react";
import SearchBar from "./SearchBar";
import "../styles/Header.css";
import { AuthContext } from "../context/AuthContext";

const Header = ({ onSearch }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="header">
      <div
        className="logo"
        style={{ cursor: "pointer" }}
        onClick={() => (window.location.href = "/")}
      >
        YouTube Clone
      </div>

      <SearchBar onSearch={onSearch} />

      <div className="user-section">
        {user ? (
          <>
            <span className="username">Hello, {user.username || user.name}</span>
            <button onClick={logout}>Sign Out</button>
          </>
        ) : (
          <button onClick={() => (window.location.href = "/login")}>
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
