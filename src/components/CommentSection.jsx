import { useEffect, useMemo, useState } from 'react';
import Avatar from './Avatar';
import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import Highlight from './Highlight';
import Icon from './Icon';
import Select from './Select';
import { CommentsSkeleton } from './Skeletons';
import { useActions, useAppState } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import { capitalize } from '../utils/format';

const STEP = 5;

export default function CommentSection({ postId }) {
  const { fetchComments } = useActions();
  const entry = useAppState().comments.byPostId[postId];
  const [input, setInput] = useState('');
  const [order, setOrder] = useState('asc');
  const [visible, setVisible] = useState(STEP);
  const query = useDebounce(input, 250);

  useEffect(() => {
    fetchComments(postId);
  }, [fetchComments, postId]);

  useEffect(() => {
    setInput('');
    setOrder('asc');
    setVisible(STEP);
  }, [postId]);

  useEffect(() => {
    setVisible(STEP);
  }, [query, order]);

  const items = entry?.items;

  const filtered = useMemo(() => {
    if (!items) return [];
    const term = query.trim().toLowerCase();
    const list = term
      ? items.filter((comment) =>
          [comment.name, comment.email, comment.body].some((field) => field.toLowerCase().includes(term))
        )
      : items;
    return order === 'asc' ? list : [...list].reverse();
  }, [items, query, order]);

  const status = entry?.status ?? 'loading';
  const total = items?.length ?? 0;

  return (
    <section className="comments" aria-labelledby="comments-heading">
      <div className="comments__head">
        <h2 id="comments-heading">
          <Icon name="chat" size={22} /> Comments
          {status === 'succeeded' && <span className="count-badge">{total}</span>}
        </h2>

        {status === 'succeeded' && total > 0 && (
          <div className="comments__tools">
            <label className="field field--search field--small">
              <span className="sr-only">Search comments</span>
              <Icon name="search" size={16} />
              <input
                type="search"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Search this thread"
              />
            </label>
            <Select
              small
              label="Order"
              value={order}
              onChange={setOrder}
              options={[
                { value: 'asc', label: 'Oldest first' },
                { value: 'desc', label: 'Newest first' },
              ]}
            />
          </div>
        )}
      </div>

      {status === 'loading' && <CommentsSkeleton />}

      {status === 'failed' && (
        <ErrorState
          compact
          title="Couldn’t load the comments"
          message={entry.error}
          onRetry={() => fetchComments(postId)}
        />
      )}

      {status === 'succeeded' && total === 0 && (
        <EmptyState compact icon="chat" title="No comments" message="Nobody has replied to this post." />
      )}

      {status === 'succeeded' && total > 0 && filtered.length === 0 && (
        <EmptyState
          compact
          title="No comments match"
          message={`Nothing in the thread mentions “${query}”.`}
          action={
            <button type="button" className="btn btn--soft" onClick={() => setInput('')}>
              Clear search
            </button>
          }
        />
      )}

      {filtered.length > 0 && (
        <>
          <ul className="comment-list">
            {filtered.slice(0, visible).map((comment) => (
              <li className="comment" key={comment.id}>
                <Avatar name={comment.name} seed={comment.email} size={40} />
                <div className="comment__main">
                  <div className="comment__head">
                    <strong>
                      <Highlight text={capitalize(comment.name)} query={query} />
                    </strong>
                    <a href={`mailto:${comment.email}`}>
                      <Highlight text={comment.email} query={query} />
                    </a>
                  </div>
                  <p>
                    <Highlight text={capitalize(comment.body.replace(/\n/g, ' '))} query={query} />
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="comments__more">
            <span className="muted">
              Showing {Math.min(visible, filtered.length)} of {filtered.length}
            </span>
            {visible < filtered.length && (
              <button type="button" className="btn btn--soft" onClick={() => setVisible((count) => count + STEP)}>
                Show more
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
