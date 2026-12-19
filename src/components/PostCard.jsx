import { memo } from 'react';
import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import FavoriteButton from './FavoriteButton';
import Highlight from './Highlight';
import Icon from './Icon';
import { capitalize, wordCount } from '../utils/format';

function PostCard({ post, author, query = '' }) {
  return (
    <article className="card post-card">
      <div className="post-card__meta">
        {author ? (
          <Link to={`/?user=${author.id}`} className="author-chip" title={`More posts by ${author.name}`}>
            <Avatar name={author.name} seed={author.id} size={32} ring />
            <span>
              <Highlight text={author.name} query={query} />
            </span>
          </Link>
        ) : (
          <span className="author-chip author-chip--muted">
            <Avatar name="?" seed={post.userId} size={32} />
            <span>Author unknown</span>
          </span>
        )}
        <span className="post-card__id">#{post.id}</span>
      </div>

      <h3 className="post-card__title">
        <Link to={`/posts/${post.id}`} className="stretched-link">
          <Highlight text={capitalize(post.title)} query={query} />
        </Link>
      </h3>

      <p className="post-card__body">
        <Highlight text={capitalize(post.body.replace(/\n/g, ' '))} query={query} />
      </p>

      <div className="post-card__footer">
        <span className="post-card__stat">
          <Icon name="file" size={15} />
          {wordCount(post.body)} words
        </span>
        <span className="post-card__read">
          Read more <Icon name="arrowRight" size={15} />
        </span>
        <FavoriteButton postId={post.id} />
      </div>
    </article>
  );
}

export default memo(PostCard);
