import React, { useState } from 'react';
const MovieInfo = () => (
  <div>
    <h1>Futurama</h1>
    <p>Directed by: Matt Groening</p>
    <p>Released: 1999</p>
    <p>Description: ...</p>
  </div>
);
const CommentForm = ({ addComment }) => {
  const [username, setUsername] = useState('');
  const [comment, setComment] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    addComment({ username, comment });
    setUsername('');
    setComment('');
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <input type="text" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Comment" />
      <button type="submit">Add Comment</button>
    </form>
  );
};
const CommentList = ({ comments }) => (
  <ul>
    {comments.map((comment, index) => (
      <li key={index}>
        <h3>{comment.username}</h3>
        <p>{comment.comment}</p>
      </li>
    ))}
  </ul>
);
const App = () => {
  const [comments, setComments] = useState([]);
  const addComment = (comment) => {
    setComments([...comments, comment]);
  };
  return (
    <div>
      <MovieInfo />
      <CommentForm addComment={addComment} />
      <CommentList comments={comments} />
    </div>
  );
};
export default App;