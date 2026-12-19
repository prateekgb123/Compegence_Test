import { Link } from 'react-router-dom';
import Avatar from './Avatar';
import Icon from './Icon';

function Row({ icon, children }) {
  return (
    <li>
      <Icon name={icon} size={17} />
      <span>{children}</span>
    </li>
  );
}

export default function UserCard({ user, postCount }) {
  const { address, company } = user;
  const addressLine = `${address.suite}, ${address.street}, ${address.city} ${address.zipcode}`;

  return (
    <section className="card user-card" aria-labelledby="author-heading">
      <div className="user-card__head">
        <Avatar name={user.name} seed={user.id} size={64} ring />
        <div>
          <h2 id="author-heading">{user.name}</h2>
          <p className="muted">@{user.username}</p>
        </div>
      </div>

      <ul className="info-list">
        <Row icon="mail">
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </Row>
        <Row icon="phone">
          <a href={`tel:${user.phone.split(' x')[0].replace(/[^\d+]/g, '')}`}>{user.phone}</a>
        </Row>
        <Row icon="globe">
          <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
            {user.website}
          </a>
        </Row>
        <Row icon="pin">
          <a
            href={`https://www.google.com/maps?q=${address.geo.lat},${address.geo.lng}`}
            target="_blank"
            rel="noreferrer"
          >
            {addressLine}
          </a>
        </Row>
        <Row icon="building">
          <strong>{company.name}</strong>
          <small>“{company.catchPhrase}”</small>
        </Row>
      </ul>

      <Link to={`/?user=${user.id}`} className="btn btn--soft btn--block">
        All {postCount} posts by {user.name.split(' ')[0]}
        <Icon name="arrowRight" size={16} />
      </Link>
    </section>
  );
}
