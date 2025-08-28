import React from 'react';
import CommentItem from './CommentItem';
import '../styles/Comment.css';

const CommentList = ({ comments }) => {
  return (
    <div className="comment-list">
      {comments.map(c => (
        <CommentItem key={c._id} comment={c} />
      ))}
    </div>
  );
};

export default CommentList;
