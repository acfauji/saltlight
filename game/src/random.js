// A tiny seeded random generator (mulberry32): the same seed gives the same
// world, which is what makes the staged screenshot scenes repeatable.

export function createRandom(seed) {
  let state = seed | 0;
  return function random() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A small helper: an integer in [lo, hi). */
export function rangeInt(random, lo, hi) {
  return lo + Math.floor(random() * (hi - lo));
}
