import React from 'react';
import '../styles/Comment.css';

const CommentItem = ({ comment }) => {
  return (
    <div className="comment-item">
      <strong>{comment.userId?.username || "Anonymous"}</strong>
      <small>{new Date(comment.createdAt).toLocaleString()}</small>
      <p>{comment.text}</p>
    </div>
  );
};

export default CommentItem;
