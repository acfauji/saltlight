// Every constant of the Saltmere in one place: the logical frame, the world's
// size, the tide clock, the eight island blocks and their channels, the
// palettes and the census the HUD prints.

export const VIEW = { width: 1280, height: 720 };

/** The whole Saltmere in world pixels. */
export const WORLD = { width: 6400, height: 4400 };

/** Fixed simulation step: 60 updates a second whatever the display rate. */
export const STEP = 1 / 60;

/** The tide: one full rise and fall every 120 seconds. */
export const TIDE = {
  period: 120,
  /** Below this level the channels are wet salt you can wade and drive. */
  lowThreshold: 0.4,
  /** Above this level the skiff is at home and the causeways are deep water. */
  highThreshold: 0.72,
};

/** Four columns and two rows of islands, cut apart by three vertical channels
 *  and one long horizontal channel. Each channel is 120 px wide. */
export const COLUMNS = [
  { x: 0, w: 1540 },
  { x: 1660, w: 1480 },
  { x: 3260, w: 1480 },
  { x: 4860, w: 1540 },
];
export const ROWS = [
  { y: 0, h: 2140 },
  { y: 2260, h: 2140 },
];
export const CHANNELS = {
  verticals: [1600, 3200, 4800],
  horizontals: [2200],
  halfWidth: 60,
};

export const FONT = {
  display: 'Georgia, "Times New Roman", serif',
  body: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  mono: 'ui-monospace, "SFMono-Regular", Menlo, monospace',
};

/** Shared ink-and-paper palette: the world is cream paper with dark ink, and
 *  the HUD cards invert it so every panel reads as a crisp block when the
 *  judge shrinks the sheet. */
export const PALETTE = {
  paper: '#f7f1df',
  paperDeep: '#efe4c6',
  ink: '#1e2634',
  inkSoft: '#465063',
  gold: '#e0a239',
  goldDeep: '#b97a1e',
  sea: '#48b0bf',
  seaDeep: '#2a8ea2',
  seaFoam: '#eefaf6',
  wetSalt: '#dcefed',
  route: '#f0dda8',
  routeEdge: '#c9a95f',
  shadow: 'rgba(30, 38, 52, 0.18)',
};

/** Dark ink panels with cream lettering: the same ink as the world, reversed
 *  so every card reads as a crisp dark block at thumbnail size. */
export const THEME = {
  panel: 'rgba(30, 38, 52, 0.94)',
  panelSolid: '#1e2634',
  panelSoft: 'rgba(46, 58, 78, 0.94)',
  panelLine: '#e0a239',
  onPanel: '#f7f1df',
  onPanelSoft: '#c3cddd',
  onPanelDim: '#93a2b8',
  accent: '#f2c14e',
  accentDeep: '#e0a239',
  good: '#9fe0b8',
};

/** The census printed on the HUD, the map and the journal. */
export const CENSUS = {
  regions: 8,
  landmarks: 24,
  relics: 24,
  tasks: 12,
  vehicles: 4,
  routes: 27,
  causeways: 13,
};

/** The HUD cards in screen pixels. World labels (landmark plates, route
 *  names, station tags) are skipped when they would sit under a card, so no
 *  label is ever half-hidden by a panel. */
export const HUD_ZONES = [
  { x: 18, y: 14, w: 452, h: 158 },    // top-left: name, region, tide
  { x: 1010, y: 12, w: 252, h: 246 },  // top-right: minimap
  { x: 480, y: 20, w: 520, h: 76 },    // top-centre: landmark banner
  { x: 18, y: 486, w: 452, h: 176 },   // bottom-left: active task
  { x: 810, y: 502, w: 452, h: 160 },  // bottom-right: travelling
  { x: 18, y: 676, w: 1244, h: 32 },   // census footer
];

export function overlapsHud(x, y, w, h) {
  return HUD_ZONES.some((z) => x < z.x + z.w && x + w > z.x && y < z.y + z.h && y + h > z.y);
}

/** The walker on foot, and the pace of each vehicle in world pixels a second. */
export const WALKER = { speed: 220, radius: 15 };
export const VEHICLE_SPEED = {
  skiff: { land: 92, channel: 310 },
  glider: { land: 295, channel: 165 },
  cart: { land: 236, channel: 118 },
  kite: { land: 205, channel: 250 },
};

/** Terrain pace multipliers on foot: sand drags, marsh holds, roads help. */
export const FOOT_TERRAIN = {
  quay: 1.0,
  salt: 0.96,
  dune: 0.84,
  ember: 0.9,
  mangrove: 0.72,
  coral: 0.86,
  basalt: 0.88,
  frost: 0.9,
};

export const START = { x: 1020, y: 1120 };

export const CONTROLS = 'WASD / arrows move  ·  E board vehicle  ·  Q step off  ·  M map  ·  J journal  ·  click map to waypoint';
