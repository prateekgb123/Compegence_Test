import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import Icon from '../components/Icon';
import { PostGridSkeleton } from '../components/Skeletons';
import { useActions, useAppState } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function SavedPage() {
  useDocumentTitle('Saved posts');
  const { posts, users, preferences } = useAppState();
  const { fetchPosts, fetchUsers, clearFavorites } = useActions();
  const { favorites } = preferences;
  const { byId: entities, status, error } = posts;
  const usersById = users.byId;

  useEffect(() => {
    fetchPosts();
    fetchUsers();
  }, [fetchPosts, fetchUsers]);

  const saved = useMemo(() => favorites.map((id) => entities[id]).filter(Boolean), [favorites, entities]);
  const loading = status === 'idle' || status === 'loading';

  return (
    <section className="container section">
      <div className="page-head">
        <div>
          <h1>Saved posts</h1>
          <p className="muted">Kept in this browser only.</p>
        </div>
        {favorites.length > 0 && (
          <button type="button" className="btn btn--soft" onClick={clearFavorites}>
            <Icon name="trash" size={16} /> Clear all
          </button>
        )}
      </div>

      {favorites.length === 0 && (
        <EmptyState
          icon="heart"
          title="You haven’t saved anything"
          message="Use the heart on a post and it will show up here."
          action={
            <Link to="/" className="btn btn--primary">
              Go to posts
            </Link>
          }
        />
      )}

      {favorites.length > 0 && loading && <PostGridSkeleton count={Math.min(favorites.length, 6)} />}

      {favorites.length > 0 && status === 'failed' && (
        <ErrorState title="Couldn’t load your saved posts" message={error} onRetry={fetchPosts} />
      )}

      {status === 'succeeded' && saved.length > 0 && (
        <div className="post-grid">
          {saved.map((post) => (
            <PostCard key={post.id} post={post} author={usersById[post.userId]} />
          ))}
        </div>
      )}
    </section>
  );
}
