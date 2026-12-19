import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import { api } from '../api/client';
import { createInitialState, rootReducer, STORAGE_KEY } from './reducer';

const StateContext = createContext(null);
const ActionsContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, undefined, createInitialState);
  const requested = useRef(new Set());

  useEffect(() => {
    document.documentElement.dataset.theme = state.preferences.theme;
  }, [state.preferences.theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.preferences));
    } catch {
      return;
    }
  }, [state.preferences]);

  const load = useCallback(async (key, type, arg, request) => {
    if (requested.current.has(key)) return;
    requested.current.add(key);
    dispatch({ type: `${type}/pending`, arg });
    try {
      const payload = await request();
      dispatch({ type: `${type}/fulfilled`, arg, payload });
    } catch (error) {
      requested.current.delete(key);
      dispatch({ type: `${type}/rejected`, arg, error: error.message });
    }
  }, []);

  const actions = useMemo(
    () => ({
      fetchPosts: () => load('posts', 'posts', undefined, api.getPosts),
      fetchUsers: () => load('users', 'users', undefined, api.getUsers),
      fetchUserDetails: (id) => load(`user:${id}`, 'userDetails', id, () => api.getUser(id)),
      fetchComments: (postId) => load(`comments:${postId}`, 'comments', postId, () => api.getComments(postId)),
      toggleFavorite: (id) => dispatch({ type: 'preferences/toggleFavorite', id }),
      toggleTheme: () => dispatch({ type: 'preferences/toggleTheme' }),
      clearFavorites: () => dispatch({ type: 'preferences/clearFavorites' }),
      setView: (view) => dispatch({ type: 'preferences/setView', view }),
    }),
    [load]
  );

  return (
    <ActionsContext.Provider value={actions}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </ActionsContext.Provider>
  );
}

export function useAppState() {
  const value = useContext(StateContext);
  if (!value) throw new Error('useAppState must be used inside AppProvider');
  return value;
}

export function useActions() {
  const value = useContext(ActionsContext);
  if (!value) throw new Error('useActions must be used inside AppProvider');
  return value;
}
