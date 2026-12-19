import { NavLink, Link } from 'react-router-dom';
import { useActions, useAppState } from '../context/AppContext';
import Icon from './Icon';

export default function Header() {
  const { preferences } = useAppState();
  const { toggleTheme } = useActions();
  const favoriteCount = preferences.favorites.length;
  const next = preferences.theme === 'dark' ? 'light' : 'dark';

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="brand" aria-label="Compegence Posts home">
          <span className="brand__mark">C</span>
          <span className="brand__name">
            Compegence <span className="brand__tag">Posts</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className="nav__link">
            <Icon name="grid" size={18} />
            <span>Posts</span>
          </NavLink>
          <NavLink to="/saved" className="nav__link">
            <Icon name="heart" size={18} />
            <span>Saved</span>
            {favoriteCount > 0 && <span className="count-badge">{favoriteCount}</span>}
          </NavLink>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${next} theme`}
            title={`Switch to ${next} theme`}
          >
            <Icon name={preferences.theme === 'dark' ? 'sun' : 'moon'} size={19} />
          </button>
        </nav>
      </div>
    </header>
  );
}
