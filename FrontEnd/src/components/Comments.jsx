
import React, { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "../styles/Comments.css";

const Comments = ({ videoId }) => {
  const { user } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get(`/comments/${videoId}`);
        setComments(res.data);
      } catch (err) {
        console.error("Error loading comments:", err);
      }
    };
    fetchComments();
  }, [videoId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Login to comment!");
    if (!text.trim()) return;

    try {
      const res = await api.post("/comments", { videoId, text });
      setComments((prev) => [res.data, ...prev]);
      setText("");
    } catch (err) {
      console.error("Error posting comment:", err);
    }
  };

  return (
    <div className="comments">
      <h3>{comments.length} Comments</h3>

      {user && (
        <form className="comment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Add a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit">Comment</button>
        </form>
      )}

      <div className="comment-list">
        {comments.map((c) => (
          <div key={c._id} className="comment">
            <strong>{c.userId?.username || "Anonymous"}</strong>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;
