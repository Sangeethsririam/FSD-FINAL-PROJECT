import React from "react";
import { useAuth } from "../hooks/useAuth";

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) return <div>Please login to view your profile.</div>;

  return (
    <div className="profile-page">
      <h2>{user.username || user.name}'s Profile</h2>
      <img
        src={user.avatar || "/default-avatar.png"}
        alt={user.username || user.name}
        width="100"
        height="100"
        style={{ borderRadius: "50%" }}
      />
      <p>Email: {user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Profile;