// The eight regions of the Saltmere: two rows of four islands, each with its
// own terrain, palette, and a short line a traveller reads on the map.

export const REGIONS = [
  {
    id: 'brinegate', name: 'Brinegate Harbour', short: 'Brinegate',
    col: 0, row: 0, cx: 770, cy: 1070, terrain: 'quay',
    blurb: 'Tide-worn quay walls, a beacon, and the post where the gulls argue.',
    palette: { ground: '#e9dcc0', ground2: '#dccda8', accent: '#2f8f9d', detail: '#b9a97f' },
  },
  {
    id: 'glasswake', name: 'Glasswake Flats', short: 'Glasswake',
    col: 1, row: 0, cx: 2400, cy: 1070, terrain: 'salt',
    blurb: 'Salt pans that hold the sky, and a bell half asleep beneath them.',
    palette: { ground: '#e8efe9', ground2: '#d3e4e2', accent: '#6fb6b2', detail: '#bfd6d2' },
  },
  {
    id: 'marrow', name: 'Marrow Dunes', short: 'Marrow',
    col: 2, row: 0, cx: 4000, cy: 1070, terrain: 'dune',
    blurb: 'Long yellow dunes where the wind plays harp-strings of bone.',
    palette: { ground: '#f0d391', ground2: '#e2bd6d', accent: '#c98b3a', detail: '#d8ac5c' },
  },
  {
    id: 'mangrove', name: 'Mangrove Hollow', short: 'Mangrove',
    col: 3, row: 0, cx: 5630, cy: 1070, terrain: 'mangrove',
    blurb: 'Green water threaded by roots, with fireflies over the boardwalk.',
    palette: { ground: '#bfdcae', ground2: '#9cc887', accent: '#3f7a58', detail: '#7fae6a' },
  },
  {
    id: 'basalt', name: 'Basalt Rise', short: 'Basalt',
    col: 0, row: 1, cx: 770, cy: 3330, terrain: 'basalt',
    blurb: 'Cold hexagon cliffs and a stair of anvils that rings when struck.',
    palette: { ground: '#cfcdd6', ground2: '#b4b1c2', accent: '#6b6685', detail: '#9a96ac' },
  },
  {
    id: 'coral', name: 'Coral Shallows', short: 'Coral',
    col: 1, row: 1, cx: 2400, cy: 3330, terrain: 'coral',
    blurb: 'Warm shallows of coral and a clock that drowned at half tide.',
    palette: { ground: '#f5d3c4', ground2: '#ebbaa8', accent: '#e2766e', detail: '#dfa48f' },
  },
  {
    id: 'ember', name: 'Ember Vents', short: 'Ember',
    col: 2, row: 1, cx: 4000, cy: 3330, terrain: 'ember',
    blurb: 'Red earth, glass kilns, and steam that climbs from the vents.',
    palette: { ground: '#f0c3a4', ground2: '#e3a178', accent: '#c6542c', detail: '#d38a5f' },
  },
  {
    id: 'moonfrost', name: 'Moonfrost Reach', short: 'Moonfrost',
    col: 3, row: 1, cx: 5630, cy: 3330, terrain: 'frost',
    blurb: 'Pale ice and a long lantern that never quite goes out.',
    palette: { ground: '#dbe7f2', ground2: '#c2d6e8', accent: '#7b9fc4', detail: '#a9c2dc' },
  },
];

export function regionById(id) {
  return REGIONS.find((r) => r.id === id) || REGIONS[0];
}

/** Which region holds a world point: a nearest-centre read of a 4x2 grid. */
export function regionAt(x, y) {
  let best = REGIONS[0];
  let bestDist = Infinity;
  for (const r of REGIONS) {
    const dx = x - r.cx;
    const dy = y - r.cy;
    const d = dx * dx + dy * dy;
    if (d < bestDist) {
      best = r;
      bestDist = d;
    }
  }
  return best;
}
