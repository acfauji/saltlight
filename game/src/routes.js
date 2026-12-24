// The twenty-seven named routes of the Saltmere, drawn as pale stepped tracks
// with signposts at both ends. Thirteen of them cross a channel: those are the
// tidal causeways, open to the walker at low water and to the skiff at any tide.

export const ROUTES = [
  { id: 'harbour-mile', name: 'The Harbour Mile', points: [[1060, 760], [800, 1050], [560, 1380]] },
  { id: 'glass-causeway', name: 'The Glass Causeway', points: [[1060, 760], [1500, 820], [1850, 860], [2180, 900]], causeway: true },
  { id: 'bell-road', name: 'Bell Road', points: [[2180, 900], [2500, 1150], [2760, 1350]] },
  { id: 'marrow-track', name: 'The Marrow Track', points: [[2760, 1350], [3050, 1100], [3300, 900], [3700, 760]], causeway: true },
  { id: 'arch-descent', name: 'The Arch Descent', points: [[3700, 760], [4050, 1050], [4400, 1500]] },
  { id: 'mangrove-boardwalk', name: 'The Mangrove Boardwalk', points: [[4400, 1500], [4700, 1150], [4950, 850], [5200, 800]], causeway: true },
  { id: 'firefly-path', name: 'The Firefly Path', points: [[5200, 800], [5600, 1000], [6020, 1300]] },
  { id: 'stair-road', name: 'Stair Road', points: [[700, 2760], [950, 3250], [1180, 3800]] },
  { id: 'coral-way', name: 'The Coral Way', points: [[1180, 3800], [1600, 3850], [2020, 3820]], causeway: true },
  { id: 'clock-road', name: 'Clock Road', points: [[2020, 3820], [2400, 3350], [2760, 2860]] },
  { id: 'kiln-trail', name: 'The Kiln Trail', points: [[2760, 2860], [3150, 2820], [3620, 2860]], causeway: true },
  { id: 'orchard-road', name: 'Orchard Road', points: [[3620, 2860], [4050, 3400], [4420, 3820]] },
  { id: 'frost-way', name: 'The Frost Way', points: [[4420, 3820], [4800, 3300], [5200, 2840]], causeway: true },
  { id: 'spire-path', name: 'The Spire Path', points: [[5200, 2840], [5600, 3250], [6000, 3740]] },
  { id: 'long-tide-road', name: 'The Long Tide Road', points: [[560, 1380], [620, 1800], [680, 2200], [700, 2760]], causeway: true },
  { id: 'half-moon-crossing', name: 'The Half-Moon Crossing', points: [[2760, 1350], [2760, 1800], [2760, 2200], [2760, 2860]], causeway: true },
  { id: 'ember-crossing', name: 'The Ember Crossing', points: [[4400, 1500], [4420, 1850], [4430, 2200], [4200, 2600], [3620, 2860]], causeway: true },
  { id: 'far-crossing', name: 'The Far Crossing', points: [[6020, 1300], [5800, 1800], [5550, 2200], [5200, 2840]], causeway: true },
  { id: 'weighhouse-road', name: 'The Weighhouse Road', points: [[1060, 760], [1150, 1250], [1150, 1750]] },
  { id: 'salt-gardens-causeway', name: 'The Salt Gardens Causeway', points: [[560, 1380], [900, 1600], [1400, 1700], [1800, 1650]], causeway: true },
  { id: 'rib-track', name: 'The Rib Track', points: [[4400, 1500], [4150, 1700], [3900, 1880]] },
  { id: 'mill-causeway', name: 'The Mill Causeway', points: [[4400, 1500], [4700, 1620], [5200, 1750]], causeway: true },
  { id: 'mill-stair', name: 'The Mill Stair', points: [[5200, 800], [5200, 1250], [5200, 1750]] },
  { id: 'echo-road', name: 'The Echo Road', points: [[700, 2760], [900, 2700], [1100, 2650]] },
  { id: 'warm-crossing', name: 'The Warm Crossing', points: [[1100, 2650], [1500, 2700], [1900, 2750]], causeway: true },
  { id: 'bellows-road', name: 'The Bellows Road', points: [[3620, 2860], [3800, 2750], [3950, 2650]] },
  { id: 'icehouse-way', name: 'The Icehouse Way', points: [[6000, 3740], [5650, 3850], [5300, 3900]] },
];

export const CAUSEWAYS = ROUTES.filter((r) => r.causeway);

/** The route a point is closest to (within `reach` px of any of its segments). */
export function routeNear(x, y, reach) {
  let best = null;
  let bestDist = reach;
  for (const route of ROUTES) {
    for (let i = 0; i < route.points.length - 1; i += 1) {
      const [ax, ay] = route.points[i];
      const [bx, by] = route.points[i + 1];
      const dx = bx - ax;
      const dy = by - ay;
      const len2 = dx * dx + dy * dy || 1;
      let t = ((x - ax) * dx + (y - ay) * dy) / len2;
      t = Math.max(0, Math.min(1, t));
      const px = ax + t * dx;
      const py = ay + t * dy;
      const dist = Math.hypot(x - px, y - py);
      if (dist < bestDist) {
        bestDist = dist;
        best = route;
      }
    }
  }
  return best;
}

/** The midpoint of a route, where its name plate is drawn. */
export function routeMidpoint(route) {
  const pts = route.points;
  const mid = pts[Math.floor(pts.length / 2)];
  return { x: mid[0], y: mid[1] };
}
