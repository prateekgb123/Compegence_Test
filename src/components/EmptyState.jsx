import Icon from './Icon';

export default function EmptyState({ icon = 'search', title, message, action, compact = false }) {
  return (
    <div className={`state ${compact ? 'state--compact' : ''}`}>
      <span className="state__icon">
        <Icon name={icon} size={compact ? 22 : 30} />
      </span>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {action}
    </div>
  );
}
