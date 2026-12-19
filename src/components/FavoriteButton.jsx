import Icon from './Icon';
import { useActions, useAppState } from '../context/AppContext';

export default function FavoriteButton({ postId, withLabel = false }) {
  const { toggleFavorite } = useActions();
  const active = useAppState().preferences.favorites.includes(postId);

  return (
    <button
      type="button"
      className={`fav-btn ${active ? 'is-active' : ''} ${withLabel ? 'with-label' : ''}`}
      onClick={() => toggleFavorite(postId)}
      aria-pressed={active}
      aria-label={active ? 'Remove from saved posts' : 'Save post'}
      title={active ? 'Remove from saved posts' : 'Save post'}
    >
      <Icon name="heart" size={18} filled={active} />
      {withLabel && <span>{active ? 'Saved' : 'Save'}</span>}
    </button>
  );
}
