import { Suspense } from "react";
import { loadRows } from "@/app/lib/archive/load";

/** One link per publisher. Mission pages stay off this list. */
const SOURCE_PORTALS: Record<string, string> = {
  "NASA NSSDCA": "https://nssdc.gsfc.nasa.gov/",
  "NASA Science": "https://science.nasa.gov/",
  "Lunar Reconnaissance Orbiter Camera": "https://www.lroc.asu.edu/",
  "NASA History Program Office": "https://www.nasa.gov/history/",
  "NASA PDS": "https://pds.nasa.gov/",
  "NASA JPL": "https://www.jpl.nasa.gov/",
  "NASA NAIF / JPL": "https://naif.jpl.nasa.gov/",
};

const SOURCE_ORDER = Object.keys(SOURCE_PORTALS);

/** Imagery publishers, one link each, same shape as the data-source list. */
const BASEMAP_CREDITS = [
  {
    title: "NASA Scientific Visualization Studio",
    url: "https://svs.gsfc.nasa.gov/4720/",
  },
  {
    title: "PDS Geosciences Node",
    url: "https://pds-geosciences.wustl.edu/missions/lro/",
  },
  {
    title: "ESA, DLR, and Freie Universität Berlin",
    url: "https://hrscteam.dlr.de/public/data/globalcolor.php",
  },
  {
    title: "ESA",
    url: "https://doi.org/10.57780/esa-t4y39mj",
  },
] as const;

function SourceLinks({ sources }: { sources: ReadonlyArray<{ title: string; url: string }> }) {
  return (
    <ul className="m-0 grid list-none gap-3 p-0">
      {sources.map((source) => (
        <li key={source.url}>
          <a href={source.url} rel="noreferrer">
            <strong>{source.title}</strong>
          </a>
        </li>
      ))}
    </ul>
  );
}

function dataSources(sources: Array<{ publisher: string; url: string }>) {
  const byPublisher = new Map<string, string>();
  for (const source of sources) {
    if (byPublisher.has(source.publisher)) continue;
    const portal = SOURCE_PORTALS[source.publisher];
    byPublisher.set(source.publisher, portal ?? new URL(source.url).origin);
  }
  return [...byPublisher.entries()]
    .sort((left, right) => {
      const leftIndex = SOURCE_ORDER.indexOf(left[0]);
      const rightIndex = SOURCE_ORDER.indexOf(right[0]);
      if (leftIndex === -1 && rightIndex === -1) return left[0].localeCompare(right[0]);
      if (leftIndex === -1) return 1;
      if (rightIndex === -1) return -1;
      return leftIndex - rightIndex;
    })
    .map(([title, url]) => ({ title, url }));
}

async function CreditList() {
  const rows = await loadRows();
  const sources = dataSources(rows.sources);
  return (
    <article className="surface grid flex-1 content-start gap-4 p-4 sm:p-5">
      <div>
        <p className="eyebrow">How this archive was made</p>
        <h2 className="m-0 text-2xl font-medium tracking-tight">Sources</h2>
      </div>
      <p className="m-0">
        Coordinates, dates, and instrument lists are copied from these sources. When published numbers disagree,
        both are kept. The Moon uses the LROC-imaged coordinate; Mars uses the surveyed mission coordinate.
        Missing coordinates are left blank.
      </p>
      <SourceLinks sources={sources} />
      <h2 className="m-0 text-2xl font-medium tracking-tight">Base map</h2>
      <SourceLinks sources={BASEMAP_CREDITS} />
    </article>
  );
}

export default function CreditsPage() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Suspense fallback={<p className="quiet">Opening credits…</p>}>
        <CreditList />
      </Suspense>
    </div>
  );
}
