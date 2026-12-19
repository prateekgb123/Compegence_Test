import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <div className="container section">
      <EmptyState
        icon="alert"
        title="Page not found"
        message="That address doesn’t lead anywhere."
        action={
          <Link to="/" className="btn btn--primary">
            Back to posts
          </Link>
        }
      />
    </div>
  );
}
