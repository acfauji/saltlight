// The twelve tasks of the Saltmere: eight of one region, one per island, and four
// that cross the water between two regions. Each task is built from two relics:
// gather both and the task closes.
//
// A task is never handed in: the world watches what the traveller carries and
// where they have been, so a task completes the moment its relics are in hand.

export const QUESTS = [
  {
    id: 'lightkeepers-round', title: "The Light-Keeper's Round", region: 'brinegate',
    giver: 'brinegate-light', relics: ['beam-key', 'tideletter'], titleEarned: 'Light-Keeper',
    summary: 'Take the Beam Key from Brinegate Light down to Gulls\u2019 Post and read the Tide-Letter before the water turns.',
  },
  {
    id: 'bell-below', title: 'The Bell Below', region: 'glasswake',
    giver: 'sleeping-bell', relics: ['bell-clapper', 'sky-shard'], titleEarned: 'Bell-Reader',
    summary: 'Find the clapper of the Sleeping Bell and a shard of sky from the Mirror Pans while the pans are still wet.',
  },
  {
    id: 'bones-of-the-arch', title: 'Bones of the Arch', region: 'marrow',
    giver: 'marrow-arch', relics: ['arch-tooth', 'wind-string'], titleEarned: 'Arch-Walker',
    summary: 'Climb the Marrow Arch for its tooth, then cross the dunes to the Windharps and cut one string.',
  },
  {
    id: 'what-roots-wait-for', title: 'What the Roots Wait For', region: 'mangrove',
    giver: 'root-that-waits', relics: ['root-key', 'firefly-jar'], titleEarned: 'Root-Friend',
    summary: 'Ask the Root-That-Waits for its key, then carry it along the boardwalk to the fireflies at Firefly Quay.',
  },
  {
    id: 'the-stairs-toll', title: "The Stair's Toll", region: 'basalt',
    giver: 'anvil-stair', relics: ['anvil-coin', 'crown-shard'], titleEarned: 'Stair-Ringer',
    summary: 'Climb the Anvil Stair for its ringing coin, then walk the crown of basalt pillars for a shard of the tallest.',
  },
  {
    id: 'clock-at-half-tide', title: 'The Clock at Half Tide', region: 'coral',
    giver: 'drowned-clock', relics: ['coral-branch', 'clock-spring'], titleEarned: 'Clock-Mender',
    summary: 'Cut a branch at the Coral Gate and bring it to the Drowned Clock before the spring stops at half tide.',
  },
  {
    id: 'kiln-of-red-glass', title: 'Kiln of the Red Glass', region: 'ember',
    giver: 'glass-kiln', relics: ['ember-bead', 'steam-bloom'], titleEarned: 'Glass-Blower',
    summary: 'Take a glowing bead from the Glass Kiln, then cross the warm earth to the steam-trees at the Steam Orchard.',
  },
  {
    id: 'long-lanterns-answer', title: "The Long Lantern's Answer", region: 'moonfrost',
    giver: 'long-lantern', relics: ['frost-wick', 'spire-chime'], titleEarned: 'Lamp-Carrier',
    summary: 'Take the Frost Wick from the Long Lantern and answer the hum of the Moonfrost Spire with its chime.',
  },
  {
    id: 'tide-table', title: 'The Tide Table', region: null, scope: 'Brinegate to Glasswake',
    giver: 'weighhouse', relics: ['brass-weight', 'salt-rake'], titleEarned: 'Tide-Setter',
    summary: 'Weigh the salt at the Weighhouse, then carry the Salt Rake across the causeway to the Salt Gardens before the water turns.',
  },
  {
    id: 'the-bone-song', title: 'The Bone Song', region: null, scope: 'Marrow to Coral',
    giver: 'rib-field', relics: ['rib-flute', 'warm-pearl'], titleEarned: 'Bone-Singer',
    summary: 'Play the flute from the Rib Field all the way to the Warm Spring in the Coral Shallows.',
  },
  {
    id: 'the-mills-answer', title: "The Mill's Answer", region: null, scope: 'Mangrove to Basalt',
    giver: 'tide-mill', relics: ['mill-gear', 'echo-stone'], titleEarned: 'Mill-Wright',
    summary: 'Take the gear from the Tide Mill to the Echo Wells and shout the old wheel back into motion.',
  },
  {
    id: 'the-glass-lens', title: 'The Glass Lens', region: null, scope: 'Ember to Moonfrost',
    giver: 'ember-bellows', relics: ['bellows-handle', 'ice-lens'], titleEarned: 'Lens-Grinder',
    summary: 'Gather the Bellows Handle at the Ember Bellows and the Ice Lens from the Icehouse, and grind the lens between them.',
  },
];

export function questById(id) {
  return QUESTS.find((q) => q.id === id) || null;
}

export function questForRegion(regionId) {
  return QUESTS.find((q) => q.region === regionId) || null;
}

/** How many of a task's relics are carried. */
export function questProgress(quest, carried) {
  let done = 0;
  for (const id of quest.relics) if (carried && carried.has && carried.has(id)) done += 1;
  return done;
}
