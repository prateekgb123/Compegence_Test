import { useEffect, useRef } from 'react';
import Icon from './Icon';
import Select from './Select';

export const SORT_OPTIONS = [
  { value: 'default', label: 'Original order' },
  { value: 'title-asc', label: 'Title (A–Z)' },
  { value: 'title-desc', label: 'Title (Z–A)' },
  { value: 'longest', label: 'Longest first' },
  { value: 'author', label: 'Author (A–Z)' },
];

export default function FilterBar({
  input,
  onInput,
  user,
  onUser,
  sort,
  onSort,
  users,
  view,
  onView,
  hasFilters,
  onClear,
}) {
  const searchRef = useRef(null);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target.isContentEditable) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const activeAuthor = users.find((item) => String(item.id) === user);
  const activeSort = SORT_OPTIONS.find((option) => option.value === sort);

  return (
    <div className="filter-bar card" role="search">
      <div className="filter-bar__row">
        <label className="control control--grow">
          <span className="control__label">Search</span>
          <span className="field field--search">
            <Icon name="search" size={18} />
            <input
              ref={searchRef}
              type="search"
              value={input}
              onChange={(event) => onInput(event.target.value)}
              placeholder="Title, text or author name"
            />
            {input ? (
              <button type="button" className="field__clear" onClick={() => onInput('')} aria-label="Clear search">
                <Icon name="x" size={16} />
              </button>
            ) : (
              <kbd className="field__hint" aria-hidden="true">/</kbd>
            )}
          </span>
        </label>

        <div className="control">
          <span className="control__label" aria-hidden="true">Author</span>
          <Select
            label="Author"
            value={user}
            onChange={onUser}
            options={[{ value: '', label: 'All authors' }, ...users.map((item) => ({ value: String(item.id), label: item.name }))]}
          />
        </div>

        <div className="control">
          <span className="control__label" aria-hidden="true">Sort by</span>
          <Select label="Sort by" value={sort} onChange={onSort} options={SORT_OPTIONS} />
        </div>

        <div className="control">
          <span className="control__label" aria-hidden="true">Layout</span>
          <div className="segmented" role="group" aria-label="Layout">
            <button
              type="button"
              className={view === 'grid' ? 'is-active' : ''}
              onClick={() => onView('grid')}
              aria-pressed={view === 'grid'}
              aria-label="Grid layout"
              title="Grid"
            >
              <Icon name="grid" size={18} />
            </button>
            <button
              type="button"
              className={view === 'list' ? 'is-active' : ''}
              onClick={() => onView('list')}
              aria-pressed={view === 'list'}
              aria-label="List layout"
              title="List"
            >
              <Icon name="list" size={18} />
            </button>
          </div>
        </div>
      </div>

      {hasFilters && (
        <div className="filter-chips">
          <span className="filter-chips__label">Showing</span>
          {input.trim() && (
            <span className="chip">
              Search: “{input.trim()}”
              <button type="button" onClick={() => onInput('')} aria-label="Remove search filter">
                <Icon name="x" size={13} />
              </button>
            </span>
          )}
          {activeAuthor && (
            <span className="chip">
              Author: {activeAuthor.name}
              <button type="button" onClick={() => onUser('')} aria-label="Remove author filter">
                <Icon name="x" size={13} />
              </button>
            </span>
          )}
          {sort !== 'default' && activeSort && (
            <span className="chip">
              Sorted: {activeSort.label}
              <button type="button" onClick={() => onSort('default')} aria-label="Reset sorting">
                <Icon name="x" size={13} />
              </button>
            </span>
          )}
          <button type="button" className="btn btn--ghost chip-clear" onClick={onClear}>
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
