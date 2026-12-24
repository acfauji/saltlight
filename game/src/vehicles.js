// The four vehicles of the Saltmere and the twelve places they are moored.
//
// On foot the channels are a wall at high tide. A vehicle is the way across:
//   - Tide Skiff  : fastest in a channel at any tide (310), slow on land (92)
//   - Dune Glider : fastest on open land (295), can ford a channel (165)
//   - Lamp Cart   : steady on land (236), carries a lantern that reads signposts
//                     from further away; fords a channel slowly (118)
//   - Salt Kite   : the all-tide sailer: 250 in a channel, 205 on land, never
//                     stranded at either tide (205 land / 250 channel)

export const VEHICLE_KINDS = {
  skiff: {
    id: 'skiff', name: 'Tide Skiff', color: '#2f8f9d', accent: '#f7f1df',
    verb: 'Sail', landSpeed: 92, channelSpeed: 310,
    line: 'Fastest in a channel at any tide; crawls on land.',
  },
  glider: {
    id: 'glider', name: 'Dune Glider', color: '#c98b3a', accent: '#f7f1df',
    verb: 'Glide', landSpeed: 295, channelSpeed: 165,
    line: 'Fastest on open land and the dunes; fords a channel.',
  },
  cart: {
    id: 'cart', name: 'Lamp Cart', color: '#8a5a3a', accent: '#f2c14e',
    verb: 'Drive', landSpeed: 236, channelSpeed: 118,
    line: 'Steady on the roads; its lantern spots landmarks from further.',
  },
  kite: {
    id: 'kite', name: 'Salt Kite', color: '#6a4c93', accent: '#f7f1df',
    verb: 'Sail', landSpeed: 205, channelSpeed: 250,
    line: 'The all-tide sailer: quick on land and quick in the channel.',
  },
};

export const VEHICLE_STATIONS = [
  { id: 'skiff-brinegate', kind: 'skiff', x: 1200, y: 930, region: 'brinegate' },
  { id: 'cart-gulls', kind: 'cart', x: 700, y: 1520, region: 'brinegate' },
  { id: 'glider-mirror', kind: 'glider', x: 2900, y: 1200, region: 'glasswake' },
  { id: 'skiff-coral', kind: 'skiff', x: 1880, y: 3700, region: 'coral' },
  { id: 'cart-anvil', kind: 'cart', x: 900, y: 2820, region: 'basalt' },
  { id: 'glider-harps', kind: 'glider', x: 4280, y: 1360, region: 'marrow' },
  { id: 'glider-orchard', kind: 'glider', x: 4300, y: 3680, region: 'ember' },
  { id: 'cart-lantern', kind: 'cart', x: 5330, y: 2980, region: 'moonfrost' },
  { id: 'skiff-firefly', kind: 'skiff', x: 5930, y: 1440, region: 'mangrove' },
  { id: 'kite-gardens', kind: 'kite', x: 2050, y: 1400, region: 'glasswake' },
  { id: 'kite-mill', kind: 'kite', x: 5420, y: 1620, region: 'mangrove' },
  { id: 'kite-icehouse', kind: 'kite', x: 5560, y: 3780, region: 'moonfrost' },
];

export function stationAt(x, y, radius) {
  for (const station of VEHICLE_STATIONS) {
    const dx = x - station.x;
    const dy = y - station.y;
    if (dx * dx + dy * dy <= radius * radius) return station;
  }
  return null;
}

export function kindOf(id) {
  return VEHICLE_KINDS[id] || VEHICLE_KINDS.skiff;
}

/** The speed a vehicle travels at on land or in a channel. */
export function vehicleSpeed(kindId, inChannel) {
  const kind = kindOf(kindId);
  return inChannel ? kind.channelSpeed : kind.landSpeed;
}
