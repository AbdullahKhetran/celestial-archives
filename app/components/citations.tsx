import type { Citation } from "@/types/archive";

type CitationsProps = {
  items: Citation[];
};

export default function Citations({ items }: CitationsProps) {
  if (items.length === 0) return null;
  return (
    <ul className="m-0 grid list-none gap-1 p-0 font-ui text-sm">
      {items.map((item) => (
        <li key={item.sourceId} className="flex flex-wrap items-baseline gap-2">
          <a href={item.url} rel="noreferrer">
            {item.title}
          </a>
          <span className="quiet">{item.publisher}</span>
        </li>
      ))}
    </ul>
  );
}

/** Inline [1][2] marks. Each number opens the cited page. */
export function CitationMarks({ items }: CitationsProps) {
  if (items.length === 0) return null;
  return (
    <>
      {items.map((item, index) => (
        <a
          key={item.sourceId}
          href={item.url}
          rel="noreferrer"
          aria-label={`Source ${index + 1}: ${item.title}`}
          className={`align-super font-ui text-xs no-underline hover:underline ${index === 0 ? "ml-1" : ""}`}
        >
          [{index + 1}]
        </a>
      ))}
    </>
  );
}
