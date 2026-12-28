/**
 * Vimeo-uploaddatums uit de public oEmbed API (2025-12-28), als ISO 8601 met
 * Europe/Amsterdam-offset. Bron: GET https://vimeo.com/api/oembed.json?url=https://vimeo.com/{id}
 */
export const VIMEO_UPLOAD_DATES: Record<string, string> = {
  "996175955": "2024-08-08T08:23:32+02:00",
  "1006936645": "2024-09-06T08:24:33+02:00",
  "1011277435": "2024-09-20T06:12:45+02:00",
  "1014734945": "2024-10-01T05:49:56+02:00",
  "1014752844": "2024-10-01T06:41:29+02:00",
  "1020932745": "2024-10-18T06:50:57+02:00",
  "1046776509": "2025-01-14T08:57:41+01:00",
  "1056811949": "2025-02-14T10:31:56+01:00",
  "1249619549": "2026-11-24T05:27:10+01:00",
  "1249620445": "2026-11-24T05:30:19+01:00",
  "1249620446": "2026-11-24T05:30:19+01:00",
  "1249620447": "2026-11-24T05:30:19+01:00",
  "1249620449": "2026-11-24T05:30:19+01:00",
  "1249620492": "2026-11-24T05:30:26+01:00",
};

const VIMEO_ID_RE = /vimeo\.com\/video\/(\d+)/;

/** Haalt het numerieke Vimeo-id uit een embed- of player-URL. */
export function vimeoIdFromSrc(src: string): string | undefined {
  return src.match(VIMEO_ID_RE)?.[1];
}

/** Geeft de ISO-uploaddatum voor een embed-src, indien Vimeo en bekend in de map. */
export function uploadDateForEmbedSrc(src: string): string | undefined {
  const id = vimeoIdFromSrc(src);
  return id ? VIMEO_UPLOAD_DATES[id] : undefined;
}