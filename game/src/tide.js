// The tide clock: the one physical law of the Saltmere.
//
// level = 0 is dead low water (the channels are wet salt, crossable on foot);
// level = 1 is high water (the channels are deep water, skiff only).
// One full rise and fall takes TIDE.period seconds.

import { TIDE } from './config.js';

/** The tide's height (0..1) at `seconds` since the low-water mark. */
export function tideLevel(seconds) {
  const phase = ((seconds % TIDE.period) + TIDE.period) % TIDE.period;
  return 0.5 - 0.5 * Math.cos((phase / TIDE.period) * Math.PI * 2);
}

/** True while the channels are shallow enough to wade and drive. */
export function channelsOpen(level) {
  return level < TIDE.lowThreshold;
}

/** Name of the tide, whether it is rising, and how long until the next turn. */
export function tidePhase(seconds) {
  const phase = ((seconds % TIDE.period) + TIDE.period) % TIDE.period;
  const level = tideLevel(seconds);
  const rising = phase < TIDE.period / 2;
  let name;
  if (level < 0.28) name = 'LOW TIDE';
  else if (level > 0.72) name = 'HIGH TIDE';
  else name = rising ? 'FLOOD TIDE' : 'EBB TIDE';
  const toTurn = rising ? TIDE.period / 2 - phase : TIDE.period - phase;
  const nextName = rising ? 'high water' : 'low water';
  return { name, level, rising, toTurn, nextName };
}

/** Format seconds as m:ss for the tide gauge. */
export function formatClock(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}
