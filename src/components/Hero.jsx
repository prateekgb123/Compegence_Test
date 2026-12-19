import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import Icon from './Icon';
import { capitalize } from '../utils/format';

export default function Hero({ posts, usersById, loading, authorCount, favoriteCount, onBrowse }) {
  const featured = [];
  const seen = new Set();
  for (const post of posts) {
    if (seen.has(post.userId)) continue;
    seen.add(post.userId);
    featured.push(post);
    if (featured.length === 3) break;
  }

  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1>What the Compegence team is writing and talking about</h1>
          <p className="hero__lead">
            Read posts from every author on the team, see who wrote them and follow the comments underneath. Search by topic or name to find what you need.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary btn--lg" onClick={onBrowse}>
              Browse all posts <Icon name="arrowRight" size={18} />
            </button>
            <Link to="/saved" className="btn btn--outline btn--lg">
              <Icon name="heart" size={18} />
              Saved posts{favoriteCount > 0 ? ` (${favoriteCount})` : ''}
            </Link>
          </div>

          <ul className="hero__stats">
            <li>
              <strong>{loading ? '…' : posts.length}</strong>
              <span>Posts</span>
            </li>
            <li>
              <strong>{authorCount || '…'}</strong>
              <span>Authors</span>
            </li>
            <li>
              <strong>{favoriteCount}</strong>
              <span>Saved by you</span>
            </li>
          </ul>
        </div>

        <aside className="hero__featured" aria-label="Featured posts">
          <h2 className="hero__featured-title">Start with these</h2>
          {loading &&
            [0, 1, 2].map((index) => (
              <div className="feature feature--loading" key={index} aria-hidden="true">
                <span className="skeleton skeleton--circle" />
                <div className="feature__text">
                  <span className="skeleton skeleton--line" style={{ width: '35%' }} />
                  <span className="skeleton skeleton--line" />
                </div>
              </div>
            ))}
          {!loading &&
            featured.map((post) => {
              const author = usersById[post.userId];
              return (
                <Link to={`/posts/${post.id}`} className="feature" key={post.id}>
                  <Avatar name={author?.name ?? '?'} seed={post.userId} size={38} ring />
                  <span className="feature__text">
                    <span className="feature__author">{author?.name ?? 'Author unknown'}</span>
                    <span className="feature__title">{capitalize(post.title)}</span>
                  </span>
                  <Icon name="arrowRight" size={18} className="feature__arrow" />
                </Link>
              );
            })}
        </aside>
      </div>
    </section>
  );
}
