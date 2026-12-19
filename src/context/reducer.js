export const STORAGE_KEY = 'compegence-posts:prefs';

function loadPreferences() {
  const fallback = { theme: 'light', favorites: [], view: 'grid' };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return fallback;
    return {
      theme: saved.theme === 'dark' ? 'dark' : 'light',
      favorites: Array.isArray(saved.favorites) ? saved.favorites.filter(Number.isInteger) : [],
      view: saved.view === 'list' ? 'list' : 'grid',
    };
  } catch {
    return fallback;
  }
}

export function createInitialState() {
  return {
    posts: { items: [], byId: {}, status: 'idle', error: null },
    users: { items: [], byId: {}, status: 'idle', error: null, details: {} },
    comments: { byPostId: {} },
    preferences: loadPreferences(),
  };
}

function indexById(list) {
  return list.reduce((map, item) => {
    map[item.id] = item;
    return map;
  }, {});
}

function postsReducer(state, action) {
  switch (action.type) {
    case 'posts/pending':
      return { ...state, status: 'loading', error: null };
    case 'posts/fulfilled':
      return { items: action.payload, byId: indexById(action.payload), status: 'succeeded', error: null };
    case 'posts/rejected':
      return { ...state, status: 'failed', error: action.error };
    default:
      return state;
  }
}

function usersReducer(state, action) {
  switch (action.type) {
    case 'users/pending':
      return { ...state, status: 'loading', error: null };
    case 'users/fulfilled':
      return { ...state, items: action.payload, byId: indexById(action.payload), status: 'succeeded', error: null };
    case 'users/rejected':
      return { ...state, status: 'failed', error: action.error };
    case 'userDetails/pending':
      return {
        ...state,
        details: { ...state.details, [action.arg]: { status: 'loading', data: null, error: null } },
      };
    case 'userDetails/fulfilled':
      return {
        ...state,
        details: { ...state.details, [action.arg]: { status: 'succeeded', data: action.payload, error: null } },
      };
    case 'userDetails/rejected':
      return {
        ...state,
        details: { ...state.details, [action.arg]: { status: 'failed', data: null, error: action.error } },
      };
    default:
      return state;
  }
}

function commentsReducer(state, action) {
  const set = (entry) => ({ byPostId: { ...state.byPostId, [action.arg]: entry } });
  switch (action.type) {
    case 'comments/pending':
      return set({ status: 'loading', items: [], error: null });
    case 'comments/fulfilled':
      return set({ status: 'succeeded', items: action.payload, error: null });
    case 'comments/rejected':
      return set({ status: 'failed', items: [], error: action.error });
    default:
      return state;
  }
}

function preferencesReducer(state, action) {
  switch (action.type) {
    case 'preferences/toggleFavorite':
      return {
        ...state,
        favorites: state.favorites.includes(action.id)
          ? state.favorites.filter((id) => id !== action.id)
          : [action.id, ...state.favorites],
      };
    case 'preferences/toggleTheme':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case 'preferences/clearFavorites':
      return { ...state, favorites: [] };
    case 'preferences/setView':
      return { ...state, view: action.view === 'list' ? 'list' : 'grid' };
    default:
      return state;
  }
}

export function rootReducer(state, action) {
  return {
    posts: postsReducer(state.posts, action),
    users: usersReducer(state.users, action),
    comments: commentsReducer(state.comments, action),
    preferences: preferencesReducer(state.preferences, action),
  };
}
