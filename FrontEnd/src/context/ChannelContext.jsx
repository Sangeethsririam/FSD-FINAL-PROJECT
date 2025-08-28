import React, { createContext, useState } from 'react';

export const ChannelContext = createContext();

export const ChannelProvider = ({ children }) => {
  const [channel, setChannel] = useState(null);

  const updateChannel = (channelData) => {
    setChannel(channelData);
  };

  return (
    <ChannelContext.Provider value={{ channel, updateChannel }}>
      {children}
    </ChannelContext.Provider>
  );
};
