import React, { createContext, useState } from 'react';

export const VideoContext = createContext();

export const VideoProvider = ({ children }) => {
  const [currentVideo, setCurrentVideo] = useState(null);

  const selectVideo = (video) => {
    setCurrentVideo(video);
  };

  return (
    <VideoContext.Provider value={{ currentVideo, selectVideo }}>
      {children}
    </VideoContext.Provider>
  );
};
