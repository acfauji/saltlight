// The twenty-four named landmarks of the Saltmere, three in every region. Each one
// is drawn from a distinct icon kind in landmark-art.js (the extra kinds live in
// landmark-icons.js) and holds one relic.

export const LANDMARKS = [
  {
    id: 'brinegate-light', name: 'Brinegate Light', region: 'brinegate', x: 1060, y: 760,
    icon: 'lighthouse', tone: '#2f8f9d',
    blurb: 'A striped beacon on the quay. Its lamp swings round every ten seconds.',
  },
  {
    id: 'gulls-post', name: "Gulls' Post", region: 'brinegate', x: 560, y: 1380,
    icon: 'posttower', tone: '#c98b3a',
    blurb: 'The mail tower. Every letter leaves on the low tide or waits for the skiff.',
  },
  {
    id: 'sleeping-bell', name: 'The Sleeping Bell', region: 'glasswake', x: 2180, y: 900,
    icon: 'bell', tone: '#b98a33',
    blurb: 'A great bronze bell half sunk in the salt pan, ringing only at low water.',
  },
  {
    id: 'mirror-pans', name: 'Mirror Pans', region: 'glasswake', x: 2760, y: 1350,
    icon: 'mirrors', tone: '#5fa5a8',
    blurb: 'Nine shallow pans that hold the sky, and the wind that writes on it.',
  },
  {
    id: 'marrow-arch', name: 'Marrow Arch', region: 'marrow', x: 3700, y: 760,
    icon: 'arch', tone: '#a9713a',
    blurb: 'A white arch of old bone, taller than three travellers on a cart.',
  },
  {
    id: 'windharps', name: 'The Windharps', region: 'marrow', x: 4400, y: 1500,
    icon: 'harps', tone: '#b97a1e',
    blurb: 'Four sets of strung ribs in the dunes; the wind plays them by direction.',
  },
  {
    id: 'root-that-waits', name: 'Root-That-Waits', region: 'mangrove', x: 5200, y: 800,
    icon: 'roots', tone: '#3f7a58',
    blurb: 'One mangrove grown into a doorway. It has been waiting a long time.',
  },
  {
    id: 'firefly-quay', name: 'Firefly Quay', region: 'mangrove', x: 6020, y: 1300,
    icon: 'firefly', tone: '#6a9c4a',
    blurb: 'A boardwalk lamp hung with fireflies and a bell-buoy that answers the tide.',
  },
  {
    id: 'anvil-stair', name: 'The Anvil Stair', region: 'basalt', x: 700, y: 2760,
    icon: 'stairs', tone: '#6b6685',
    blurb: 'Seven basalt steps that ring in different pitches when you climb them.',
  },
  {
    id: 'basalt-crown', name: 'Basalt Crown', region: 'basalt', x: 1180, y: 3800,
    icon: 'crown', tone: '#55506e',
    blurb: 'A ring of hexagonal pillars, the tallest catching the last light.',
  },
  {
    id: 'coral-gate', name: 'Coral Gate', region: 'coral', x: 2020, y: 3820,
    icon: 'coralgate', tone: '#e2766e',
    blurb: 'A gate of red coral standing in the shallows, warm to the hand.',
  },
  {
    id: 'drowned-clock', name: 'The Drowned Clock', region: 'coral', x: 2760, y: 2860,
    icon: 'clock', tone: '#c9806f',
    blurb: 'A tide-clock stopped at half water. Its hands still move with the sea.',
  },
  {
    id: 'glass-kiln', name: 'Glass Kiln', region: 'ember', x: 3620, y: 2860,
    icon: 'kiln', tone: '#c6542c',
    blurb: 'A brick kiln that breathes orange light and blows red glass bottles.',
  },
  {
    id: 'steam-orchard', name: 'The Steam Orchard', region: 'ember', x: 4420, y: 3820,
    icon: 'steamtree', tone: '#b4572f',
    blurb: 'Nine vent-trees whose steam blossoms open and close with the tide.',
  },
  {
    id: 'long-lantern', name: 'The Long Lantern', region: 'moonfrost', x: 5200, y: 2840,
    icon: 'lanternpost', tone: '#7b9fc4',
    blurb: 'A lantern taller than a mast, burning pale blue and never going out.',
  },
  {
    id: 'moonfrost-spire', name: 'Moonfrost Spire', region: 'moonfrost', x: 6000, y: 3740,
    icon: 'spire', tone: '#5f86b0',
    blurb: 'A spire of blue ice that hums when the tide turns.',
  },
  {
    id: 'weighhouse', name: 'The Weighhouse', region: 'brinegate', x: 1150, y: 1750,
    icon: 'weighhouse', tone: '#b9832f',
    blurb: 'A salt-weighing house on the old quay road. Its scales still swing to the last cart.',
  },
  {
    id: 'salt-gardens', name: 'The Salt Gardens', region: 'glasswake', x: 1800, y: 1650,
    icon: 'saltgarden', tone: '#6fb6b2',
    blurb: 'Raked beds of salt that flower white at low water and mirror the sky at high.',
  },
  {
    id: 'rib-field', name: 'The Rib Field', region: 'marrow', x: 3900, y: 1880,
    icon: 'ribs', tone: '#c98b3a',
    blurb: 'A field of white ribs half buried in dune, each one a different note in the wind.',
  },
  {
    id: 'tide-mill', name: 'The Tide Mill', region: 'mangrove', x: 5200, y: 1750,
    icon: 'tidemill', tone: '#3f7a58',
    blurb: 'A mill wheel that turns only when the tide turns, grinding salt to flour.',
  },
  {
    id: 'echo-wells', name: 'The Echo Wells', region: 'basalt', x: 1100, y: 2650,
    icon: 'wells', tone: '#6b6685',
    blurb: 'Three wells cut into the basalt. Shout down one and the others answer.',
  },
  {
    id: 'warm-spring', name: 'The Warm Spring', region: 'coral', x: 1900, y: 2750,
    icon: 'spring', tone: '#e2766e',
    blurb: 'A warm pool in the coral that steams at every low water and never goes cold.',
  },
  {
    id: 'ember-bellows', name: 'The Ember Bellows', region: 'ember', x: 3950, y: 2650,
    icon: 'bellows', tone: '#c6542c',
    blurb: 'A stone bellows that breathes with the earth and warms every kiln on the ridge.',
  },
  {
    id: 'icehouse', name: 'The Icehouse', region: 'moonfrost', x: 5300, y: 3900,
    icon: 'icehouse', tone: '#7b9fc4',
    blurb: 'A low dome of blue ice with a door that only opens at the coldest hour.',
  },
];

export function landmarkById(id) {
  return LANDMARKS.find((l) => l.id === id) || null;
}

export function landmarksInRegion(regionId) {
  return LANDMARKS.filter((l) => l.region === regionId);
}
