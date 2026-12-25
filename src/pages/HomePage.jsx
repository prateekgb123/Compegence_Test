import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, getUsers } from '../api/client';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [postsResponse, usersResponse] = await Promise.all([getPosts(), getUsers()]);
        setPosts(postsResponse.data);
        setUsers(usersResponse.data);
      } catch {
        setError('Could not load the posts. Please refresh the page.');
      }
      setLoading(false);
    }
    loadData();
  }, []);

  const getUserName = (userId) => users.find((user) => user.id === userId)?.name;

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <h1>All Posts</h1>
      <div className="grid">
        {posts.map((post) => (
          <Link to={`/posts/${post.id}`} className="card" key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <span className="author">By {getUserName(post.userId)}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
