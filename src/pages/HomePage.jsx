import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, getUsers } from '../api/client';
import Hero from '../components/Hero';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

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

  const getUserName = (userId) => users.find((user) => user.id === userId)?.name ?? '';

  if (loading) return <p className="container">Loading...</p>;
  if (error) return <p className="container error">{error}</p>;

  const term = search.trim().toLowerCase();

  const visiblePosts = posts.filter(
    (post) => post.title.toLowerCase().includes(term) || getUserName(post.userId).toLowerCase().includes(term)
  );

  if (sort === 'title-asc') visiblePosts.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'title-desc') visiblePosts.sort((a, b) => b.title.localeCompare(a.title));
  if (sort === 'author') visiblePosts.sort((a, b) => getUserName(a.userId).localeCompare(getUserName(b.userId)));

  const authorCount = new Set(visiblePosts.map((post) => post.userId)).size;

  return (
    <>
      <Hero postCount={visiblePosts.length} authorCount={authorCount} />
      <div className="container" id="posts">
        <h1>All Posts</h1>
        <div className="toolbar">
          <input
            type="search"
            aria-label="Search posts"
            placeholder="Search by title or author name"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select aria-label="Sort posts" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="default">Original order</option>
            <option value="title-asc">Title A to Z</option>
            <option value="title-desc">Title Z to A</option>
            <option value="author">Author name</option>
          </select>
        </div>
        {visiblePosts.length === 0 && <p>No posts found.</p>}
        <div className="grid">
          {visiblePosts.map((post) => (
            <Link to={`/posts/${post.id}`} className="card" key={post.id}>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
              <span className="author">By {getUserName(post.userId)}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
