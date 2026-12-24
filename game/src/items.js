// The twenty-four relics, one at every landmark. Gathering a task's relics
// closes that task. Each relic has a shape and colour so
// the inventory can draw it without any image file.

export const RELICS = [
  { id: 'tideletter', name: 'The Tide-Letter', landmark: 'gulls-post', glyph: '✉', color: '#c98b3a',
    blurb: 'A sealed letter that only opens at low water. It is addressed to the light.' },
  { id: 'beam-key', name: 'The Beam Key', landmark: 'brinegate-light', glyph: '⚿', color: '#2f8f9d',
    blurb: 'A brass key for the beacon lamp. It is warm even in the wind.' },
  { id: 'bell-clapper', name: 'The Bell Clapper', landmark: 'sleeping-bell', glyph: '♩', color: '#b98a33',
    blurb: 'A clapper of green bronze, still humming from the last low tide.' },
  { id: 'sky-shard', name: 'The Sky Shard', landmark: 'mirror-pans', glyph: '◈', color: '#5fa5a8',
    blurb: 'A splinter of mirrored salt that keeps a piece of the afternoon sky.' },
  { id: 'arch-tooth', name: 'The Arch Tooth', landmark: 'marrow-arch', glyph: '△', color: '#a9713a',
    blurb: 'A smooth white tooth of the old arch, light as driftwood.' },
  { id: 'wind-string', name: 'The Wind String', landmark: 'windharps', glyph: '≋', color: '#b97a1e',
    blurb: 'The longest string of the harps, cut by the wind and tied in a knot.' },
  { id: 'root-key', name: 'The Root Key', landmark: 'root-that-waits', glyph: '❧', color: '#3f7a58',
    blurb: 'A key grown, not cut: the doorway gave it up when it was asked.' },
  { id: 'firefly-jar', name: 'The Firefly Jar', landmark: 'firefly-quay', glyph: '✦', color: '#6a9c4a',
    blurb: 'A jar of nine fireflies that light the boardwalk wherever you walk.' },
  { id: 'anvil-coin', name: 'The Anvil Coin', landmark: 'anvil-stair', glyph: '⬢', color: '#6b6685',
    blurb: 'A hex coin struck on the stair. It rings a low note when shaken.' },
  { id: 'crown-shard', name: 'The Crown Shard', landmark: 'basalt-crown', glyph: '♛', color: '#55506e',
    blurb: 'A hexagonal splinter of basalt from the tallest pillar.' },
  { id: 'coral-branch', name: 'The Coral Branch', landmark: 'coral-gate', glyph: '❀', color: '#e2766e',
    blurb: 'A warm red branch of coral that keeps its colour out of the water.' },
  { id: 'clock-spring', name: 'The Clock Spring', landmark: 'drowned-clock', glyph: '◷', color: '#c9806f',
    blurb: 'A brass spring from the drowned clock. It ticks in time with the tide.' },
  { id: 'ember-bead', name: 'The Ember Bead', landmark: 'glass-kiln', glyph: '❂', color: '#c6542c',
    blurb: 'A red glass bead still glowing from the kiln.' },
  { id: 'steam-bloom', name: 'The Steam Bloom', landmark: 'steam-orchard', glyph: '✿', color: '#b4572f',
    blurb: 'A blossom of pale steam caught in glass, warm on the palm.' },
  { id: 'frost-wick', name: 'The Frost Wick', landmark: 'long-lantern', glyph: '❄', color: '#7b9fc4',
    blurb: 'A wick of blue ice from the Long Lantern, burning without heat.' },
  { id: 'spire-chime', name: 'The Spire Chime', landmark: 'moonfrost-spire', glyph: '✧', color: '#5f86b0',
    blurb: 'A chime of blue ice that rings once whenever the tide turns.' },
  { id: 'brass-weight', name: 'The Brass Weight', landmark: 'weighhouse', glyph: '⚖', color: '#b9832f',
    blurb: 'A brass salt-weight stamped with the old quay mark. It is heavier than it looks.' },
  { id: 'salt-rake', name: 'The Salt Rake', landmark: 'salt-gardens', glyph: '⚒', color: '#6fb6b2',
    blurb: 'A wooden rake with salt still caught in its teeth, white as frost in the sun.' },
  { id: 'rib-flute', name: 'The Rib Flute', landmark: 'rib-field', glyph: '♫', color: '#c98b3a',
    blurb: 'A hollow rib with three holes. The wind plays it whether you lift it or not.' },
  { id: 'mill-gear', name: 'The Mill Gear', landmark: 'tide-mill', glyph: '⚙', color: '#3f7a58',
    blurb: 'A cog of green oak from the Tide Mill, wet with salt and still turning.' },
  { id: 'echo-stone', name: 'The Echo Stone', landmark: 'echo-wells', glyph: '◉', color: '#6b6685',
    blurb: 'A black stone that repeats any word said over it, once, in a different voice.' },
  { id: 'warm-pearl', name: 'The Warm Pearl', landmark: 'warm-spring', glyph: '◍', color: '#e2766e',
    blurb: 'A pearl from the warm pool, pink as dawn and warm as a hand.' },
  { id: 'bellows-handle', name: 'The Bellows Handle', landmark: 'ember-bellows', glyph: '❋', color: '#c6542c',
    blurb: 'A copper handle worn to a shine by a hundred years of breathing fire.' },
  { id: 'ice-lens', name: 'The Ice Lens', landmark: 'icehouse', glyph: '◊', color: '#7b9fc4',
    blurb: 'A lens of clear blue ice that makes the whole island look warmer.' },
];

export function relicById(id) {
  return RELICS.find((r) => r.id === id) || null;
}

export function relicForLandmark(landmarkId) {
  return RELICS.find((r) => r.landmark === landmarkId) || null;
}
