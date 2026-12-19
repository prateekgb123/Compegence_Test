import { hueFor, initials } from '../utils/format';

export default function Avatar({ name, seed, size = 40, ring = false }) {
  const hue = hueFor(seed ?? name);
  const face = (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `hsl(${hue} 38% 40%)`,
      }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
  return ring ? <span className="avatar-ring">{face}</span> : face;
}
