import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Avatar from '../components/Avatar';
import CommentSection from '../components/CommentSection';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import FavoriteButton from '../components/FavoriteButton';
import Icon from '../components/Icon';
import UserCard from '../components/UserCard';
import { UserCardSkeleton, PageLoader } from '../components/Skeletons';
import { useActions, useAppState } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { capitalize, paragraphs, wordCount } from '../utils/format';

export default function PostDetailPage() {
  const { id } = useParams();
  const postId = Number(id);
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const { posts: postsState, users: usersState } = useAppState();
  const { fetchPosts, fetchUsers, fetchUserDetails } = useActions();
  const { items: posts, status: postsStatus, error: postsError } = postsState;
  const post = postsState.byId[postId];
  const summary = post ? usersState.byId[post.userId] : undefined;
  const details = post ? usersState.details[post.userId] : undefined;

  useDocumentTitle(post ? capitalize(post.title) : 'Post');

  useEffect(() => {
    fetchPosts();
    fetchUsers();
  }, [fetchPosts, fetchUsers]);

  const authorId = post?.userId;

  useEffect(() => {
    if (authorId) fetchUserDetails(authorId);
  }, [fetchUserDetails, authorId]);

  useEffect(() => {
    setCopied(false);
  }, [postId]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  if (postsStatus === 'idle' || postsStatus === 'loading') return <PageLoader />;

  if (postsStatus === 'failed') {
    return (
      <div className="container section">
        <ErrorState
          title="Couldn’t load this post"
          message={postsError}
          onRetry={fetchPosts}
        />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container section">
        <EmptyState
          icon="file"
          title="Post not found"
          message={`There’s no post number ${id}.`}
          action={
            <Link to="/" className="btn btn--primary">
              Back to posts
            </Link>
          }
        />
      </div>
    );
  }

  const authorPosts = posts.filter((item) => item.userId === post.userId);
  const moreFromAuthor = authorPosts.filter((item) => item.id !== post.id).slice(0, 4);
  const previous = selectPostNeighbour(posts, post.id, -1);
  const next = selectPostNeighbour(posts, post.id, 1);

  return (
    <div className="container section">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <button type="button" className="btn btn--ghost" onClick={goBack}>
          <Icon name="arrowLeft" size={16} /> Back
        </button>
        <Link to="/">Posts</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Post #{post.id}</span>
      </nav>

      <div className="detail">
        <article className="card article">
          <div className="article__meta">
            {summary ? (
              <Link to={`/?user=${summary.id}`} className="author-chip">
                <Avatar name={summary.name} seed={summary.id} size={36} ring />
                <span>{summary.name}</span>
              </Link>
            ) : (
              <span className="author-chip author-chip--muted">Unknown author</span>
            )}
            <span className="post-card__stat">
              <Icon name="file" size={15} />
              {wordCount(post.body)} words
            </span>
          </div>

          <h1>{capitalize(post.title)}</h1>

          <div className="article__body">
            {paragraphs(post.body).map((text, index) => (
              <p key={index}>{capitalize(text)}.</p>
            ))}
          </div>

          <div className="article__actions">
            <FavoriteButton postId={post.id} withLabel />
            <button type="button" className="btn btn--soft" onClick={copyLink}>
              <Icon name={copied ? 'check' : 'link'} size={16} />
              {copied ? 'Link copied' : 'Copy link'}
            </button>
          </div>
        </article>

        <nav className="pager" aria-label="More posts">
          {previous ? (
            <Link to={`/posts/${previous.id}`} className="pager__link">
              <span className="pager__label">
                <Icon name="arrowLeft" size={15} /> Previous
              </span>
              <strong>{capitalize(previous.title)}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={`/posts/${next.id}`} className="pager__link pager__link--next">
              <span className="pager__label">
                Next <Icon name="arrowRight" size={15} />
              </span>
              <strong>{capitalize(next.title)}</strong>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <CommentSection postId={post.id} />

        <aside className="detail__side">
          {(!details || details.status === 'loading') && <UserCardSkeleton />}

          {details?.status === 'failed' && (
            <ErrorState
              compact
              title="Couldn’t load the author"
              message={details.error}
              onRetry={() => fetchUserDetails(post.userId)}
            />
          )}

          {details?.status === 'succeeded' && (
            <UserCard user={details.data} postCount={authorPosts.length} />
          )}

          {moreFromAuthor.length > 0 && (
            <section className="card side-list" aria-labelledby="more-heading">
              <h2 id="more-heading">More from this author</h2>
              <ul>
                {moreFromAuthor.map((item) => (
                  <li key={item.id}>
                    <Link to={`/posts/${item.id}`}>{capitalize(item.title)}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

function selectPostNeighbour(posts, id, step) {
  const index = posts.findIndex((item) => item.id === id);
  return index === -1 ? undefined : posts[index + step];
}
