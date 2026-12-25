import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getComments, getPosts, getUser } from '../api/client';

export default function PostDetailPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const postsResponse = await getPosts();
        const foundPost = postsResponse.data.find((item) => item.id === Number(id));
        if (!foundPost) {
          setError('Post not found.');
          return;
        }
        const [userResponse, commentsResponse] = await Promise.all([getUser(foundPost.userId), getComments(id)]);
        setPost(foundPost);
        setUser(userResponse.data);
        setComments(commentsResponse.data);
      } catch {
        setError('Could not load the post. Please refresh the page.');
      }
    }
    loadData();
  }, [id]);

  if (error) return <p className="container error">{error}</p>;
  if (!post) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <Link to="/" className="back">← Back to posts</Link>

      <article className="box">
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>

      <section className="box">
        <h2>Posted by</h2>
        <p><strong>{user.name}</strong> (@{user.username})</p>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>Website: {user.website}</p>
        <p>Company: {user.company.name}</p>
        <p>City: {user.address.city}</p>
      </section>

      <section className="box">
        <h2>Comments ({comments.length})</h2>
        {comments.map((comment) => (
          <div className="comment" key={comment.id}>
            <strong>{comment.name}</strong>
            <span>{comment.email}</span>
            <p>{comment.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
