import { trackOutbound } from "../analytics.js";

// The small line of links under a row, optionally led by a plain-text label.
function RowLinks({ items = [], label, from }) {
  if (items.length === 0 && !label) return null;

  return (
    <span className="row-links ui">
      {label && <span>{label}</span>}
      {items.map((item) => (
        <a
          href={item.href}
          target="_blank"
          rel="noreferrer"
          key={item.label}
          onClick={() => trackOutbound(item.label, item.href, from)}
        >
          {item.label}
        </a>
      ))}
    </span>
  );
}

export default RowLinks;
