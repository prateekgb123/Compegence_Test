export function PostCardSkeleton() {
  return (
    <div className="card post-card skeleton-card" aria-hidden="true">
      <div className="skeleton-row">
        <span className="skeleton skeleton--circle" />
        <span className="skeleton skeleton--line" style={{ width: '40%' }} />
      </div>
      <span className="skeleton skeleton--title" />
      <span className="skeleton skeleton--title" style={{ width: '70%' }} />
      <span className="skeleton skeleton--line" />
      <span className="skeleton skeleton--line" />
      <span className="skeleton skeleton--line" style={{ width: '55%' }} />
    </div>
  );
}

export function PostGridSkeleton({ count = 9 }) {
  return (
    <div className="post-grid" role="status" aria-label="Loading posts">
      {Array.from({ length: count }, (_, index) => (
        <PostCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function CommentsSkeleton({ count = 3 }) {
  return (
    <div className="comment-list" role="status" aria-label="Loading comments">
      {Array.from({ length: count }, (_, index) => (
        <div className="comment skeleton-card" key={index} aria-hidden="true">
          <span className="skeleton skeleton--circle" />
          <div className="comment__main">
            <span className="skeleton skeleton--line" style={{ width: '35%' }} />
            <span className="skeleton skeleton--line" />
            <span className="skeleton skeleton--line" style={{ width: '75%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function UserCardSkeleton() {
  return (
    <div className="card user-card skeleton-card" role="status" aria-label="Loading author">
      <span className="skeleton skeleton--circle skeleton--big" />
      <span className="skeleton skeleton--title" style={{ width: '60%' }} />
      <span className="skeleton skeleton--line" />
      <span className="skeleton skeleton--line" />
      <span className="skeleton skeleton--line" style={{ width: '70%' }} />
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading page">
      <span className="spinner" />
    </div>
  );
}
