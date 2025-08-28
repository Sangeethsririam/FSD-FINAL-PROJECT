import React from 'react';
import '../styles/ChannelCard.css';

const ChannelCard = ({ channel, onSubscribe }) => {
  return (
    <div className="channel-card">
      <img
        src={channel.owner?.avatar || '/default-avatar.png'}
        alt={`${channel.channelName} avatar`}
        className="channel-card__avatar"
      />
      <div className="channel-card__info">
        <h3 className="channel-card__name">{channel.channelName}</h3>
        <p className="channel-card__subscribers">
          {channel.subscribers.toLocaleString()} subscribers
        </p>
      </div>
      <button
        className="channel-card__subscribe-button"
        onClick={() => onSubscribe(channel._id)}
      >
        Subscribe
      </button>
    </div>
  );
};

export default ChannelCard;
