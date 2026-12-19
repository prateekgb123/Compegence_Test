import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PostCard from '../components/PostCard';
import FilterBar from '../components/FilterBar';
import Hero from '../components/Hero';
import Pagination from '../components/Pagination';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';
import { PostGridSkeleton } from '../components/Skeletons';
import { useActions, useAppState } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PAGE_SIZE = 12;

function sortPosts(list, sort, users) {
  const sorted = [...list];
  switch (sort) {
    case 'title-asc':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'title-desc':
      return sorted.sort((a, b) => b.title.localeCompare(a.title));
    case 'longest':
      return sorted.sort((a, b) => b.body.length - a.body.length);
    case 'author':
      return sorted.sort(
        (a, b) =>
          (users[a.userId]?.name ?? '').localeCompare(users[b.userId]?.name ?? '') || a.id - b.id
      );
    default:
      return sorted;
  }
}

export default function HomePage() {
  useDocumentTitle('');
  const [params, setParams] = useSearchParams();

  const q = params.get('q') ?? '';
  const user = params.get('user') ?? '';
  const sort = params.get('sort') ?? 'default';
  const page = Math.max(1, Number(params.get('page')) || 1);

  const [input, setInput] = useState(q);
  const debounced = useDebounce(input, 300);

  const { posts: postsState, users: usersState, preferences } = useAppState();
  const { fetchPosts, fetchUsers, setView } = useActions();
  const { items: posts, status: postsStatus, error: postsError } = postsState;
  const { items: users, byId: usersById } = usersState;
  const { view } = preferences;
  const favoriteCount = preferences.favorites.length;

  const load = useCallback(() => {
    fetchPosts();
    fetchUsers();
  }, [fetchPosts, fetchUsers]);

  useEffect(() => {
    load();
  }, [load]);

  const update = useCallback(
    (changes) => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          Object.entries(changes).forEach(([key, value]) => {
            const empty =
              value === '' ||
              value == null ||
              (key === 'sort' && value === 'default') ||
              (key === 'page' && value === 1);
            if (empty) next.delete(key);
            else next.set(key, String(value));
          });
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  useEffect(() => {
    if (debounced !== q) update({ q: debounced, page: 1 });
  }, [debounced]);

  useEffect(() => {
    if (q !== debounced) setInput(q);
  }, [q]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const matches = posts.filter((post) => {
      if (user && String(post.userId) !== user) return false;
      if (!term) return true;
      const author = usersById[post.userId]?.name ?? '';
      return (
        post.title.toLowerCase().includes(term) ||
        post.body.toLowerCase().includes(term) ||
        author.toLowerCase().includes(term)
      );
    });
    return sortPosts(matches, sort, usersById);
  }, [posts, usersById, q, user, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const hasFilters = Boolean(q || user || sort !== 'default');
  const activeAuthor = user ? usersById[user] : null;

  const clearFilters = () => {
    setInput('');
    setParams({}, { replace: true });
  };

  const changePage = (next) => {
    update({ page: next });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loading = postsStatus === 'idle' || postsStatus === 'loading';

  return (
    <>
      <Hero
        posts={posts}
        usersById={usersById}
        loading={loading}
        authorCount={users.length}
        favoriteCount={favoriteCount}
        onBrowse={() => document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      />

      <section className="container section" id="browse">
        <FilterBar
          input={input}
          onInput={setInput}
          user={user}
          onUser={(value) => update({ user: value, page: 1 })}
          sort={sort}
          onSort={(value) => update({ sort: value, page: 1 })}
          users={users}
          view={view}
          onView={setView}
          hasFilters={hasFilters}
          onClear={clearFilters}
        />

        {!loading && postsStatus === 'succeeded' && (
          <p className="results-line" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'post' : 'posts'}
            {activeAuthor && (
              <>
                {' '}by <strong>{activeAuthor.name}</strong>
              </>
            )}
            {q && (
              <>
                {' '}matching “<strong>{q}</strong>”
              </>
            )}
          </p>
        )}

        {loading && <PostGridSkeleton />}

        {postsStatus === 'failed' && (
          <ErrorState title="Couldn’t load the posts" message={postsError} onRetry={load} />
        )}

        {postsStatus === 'succeeded' && filtered.length === 0 && (
          <EmptyState
            title="Nothing matches that"
            message="Check the spelling, or take off a filter."
            action={
              <button type="button" className="btn btn--primary" onClick={clearFilters}>
                Clear filters
              </button>
            }
          />
        )}

        {postsStatus === 'succeeded' && pageItems.length > 0 && (
          <>
            <div className={`post-grid ${view === 'list' ? 'post-grid--list' : ''}`}>
              {pageItems.map((post) => (
                <PostCard key={post.id} post={post} author={usersById[post.userId]} query={q} />
              ))}
            </div>
            <Pagination page={currentPage} totalPages={totalPages} onChange={changePage} />
          </>
        )}
      </section>
    </>
  );
}
