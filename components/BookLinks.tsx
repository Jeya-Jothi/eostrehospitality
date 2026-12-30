import { hotels } from "../app/data";

export default function BookLinks() {
  return (
    <div className="grid gap-2">
      {hotels.map((h) => (
        <a
          key={h.name}
          href={h.book}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex min-h-12 items-center justify-center rounded-sm px-5 text-center text-sm font-semibold text-cream ${h.bg}`}
        >
          Check {h.name}
          <span className="sr-only"> availability (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}
