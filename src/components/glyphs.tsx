// Line drawings on a 24 px grid for open source that has no icon of its own.
// Plain SVG, so the share card can draw them too.
import type { Glyph } from '@/lib/data/projects';

export const glyphs: Record<Glyph | 'code', React.ReactNode> = {
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  route: (
    <>
      <circle cx="6" cy="18.5" r="2.5" />
      <circle cx="18" cy="5.5" r="2.5" />
      <path d="M8.5 18.5H16A3.25 3.25 0 0 0 16 12H8a3.25 3.25 0 0 1 0-6.5h7.5" />
    </>
  ),
  bike: (
    <>
      <circle cx="5.5" cy="15.5" r="4" />
      <circle cx="18.5" cy="15.5" r="4" />
      <path d="M5.5 15.5 9.5 8.5h6l3 7M9.5 8.5l2.5 7 3.5-7M5.5 15.5H12M8 6h3M9.5 8.5 9.2 6M15.5 8.5l-.7-3h2.6" />
    </>
  ),
  plug: <path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4" />,
  cluster: (
    <>
      <circle cx="12" cy="5.5" r="2.5" />
      <circle cx="5.5" cy="17.5" r="2.5" />
      <circle cx="18.5" cy="17.5" r="2.5" />
      <path d="M10.8 7.7 6.7 15.3M13.2 7.7l4.1 7.6M8 17.5h8" />
    </>
  ),
  fence: (
    <>
      <circle cx="12" cy="12" r="9" strokeDasharray="2.6 3.05" />
      <path d="M12 16.5s-3.5-3.2-3.5-6a3.5 3.5 0 0 1 7 0c0 2.8-3.5 6-3.5 6z" />
      <circle cx="12" cy="10.4" r="0.6" />
    </>
  ),
  lock: (
    <>
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.3v2.2" />
    </>
  ),
  bars: <path d="M4.5 20v-8M9.5 20V5M14.5 20v-6M19.5 20V9" />,
  layers: <path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8zM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5" />,
  puzzle: (
    <path d="M10 4.5a2 2 0 1 1 4 0V6h3.5a1 1 0 0 1 1 1v3.5H17a2 2 0 1 0 0 4h1.5V18a1 1 0 0 1-1 1H14v-1.5a2 2 0 1 0-4 0V19H6.5a1 1 0 0 1-1-1v-3.5H7a2 2 0 1 0 0-4H5.5V7a1 1 0 0 1 1-1H10z" />
  ),
};
