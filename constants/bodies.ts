/** Worlds the seed inserts and the map can switch to. */
export const ARCHIVE_BODIES = [
  { id: "moon", name: "Moon" },
  { id: "mars", name: "Mars" },
] as const;

export type ArchiveBodyId = (typeof ARCHIVE_BODIES)[number]["id"];

export const DEFAULT_BODY_ID: ArchiveBodyId = "moon";

/** Map URL for one mission. The default world omits the body query. */
export function missionMapHref(bodyId: string, missionId: string): string {
  const params = new URLSearchParams();
  if (bodyId !== DEFAULT_BODY_ID) params.set("body", bodyId);
  params.set("mission", missionId);
  return `/?${params.toString()}`;
}
