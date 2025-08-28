// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { ChannelProvider } from "./context/ChannelContext";
import { VideoProvider } from "./context/VideoContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Channel from "./pages/Channel";
import Video from "./pages/Video"; // Video details page
import NotFound from "./pages/NotFound";

import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/NavBar";
import Sidebar from "./components/Sidebar";

import "./styles/global.css";
import "./styles/variables.css";

const App = () => (
  <AuthProvider>
    <ChannelProvider>
      <VideoProvider>
        <Router>
          <Navbar />
          <Sidebar />
          <main
            style={{
              marginTop: "60px",
              marginLeft: "200px",
              padding: "20px",
            }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/profile"
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                }
              />
              <Route
                path="/channel/:channelId"
                element={
                  <PrivateRoute>
                    <Channel />
                  </PrivateRoute>
                }
              />
              <Route path="/video/:id" element={<Video />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </Router>
      </VideoProvider>
    </ChannelProvider>
  </AuthProvider>
);

export default App;
