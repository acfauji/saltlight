// The rules and state of the Saltmere, with no drawing and no browser in it.
//
// What the world keeps: the traveller's place, the vehicle under them, the
// tide clock, every landmark discovered, every relic carried, and which tasks
// have closed. step() advances one fixed step and returns what just happened
// as bit flags so the loop can announce it.

import { WORLD, WALKER, CHANNELS, FOOT_TERRAIN, START } from './config.js';
import { LANDMARKS, landmarkById } from './landmarks.js';
import { RELICS, relicForLandmark } from './items.js';
import { QUESTS, questForRegion, questProgress } from './quests.js';
import { VEHICLE_STATIONS, kindOf, stationAt, vehicleSpeed } from './vehicles.js';
import { regionAt } from './regions.js';
import { tideLevel, tidePhase, channelsOpen } from './tide.js';

export const EVENT_NONE = 0;
export const EVENT_DISCOVERED = 1;
export const EVENT_RELIC = 2;
export const EVENT_QUEST = 4;
export const EVENT_BOARDED = 8;
export const EVENT_DISEMBARKED = 16;
export const EVENT_BLOCKED_WATER = 32;
export const EVENT_REGION = 64;

/** Is this point in one of the four tidal channels (or off the map)? */
export function isChannel(x, y) {
  if (x < 0 || y < 0 || x > WORLD.width || y > WORLD.height) return true;
  const half = CHANNELS.halfWidth;
  for (const cx of CHANNELS.verticals) if (Math.abs(x - cx) <= half) return true;
  for (const cy of CHANNELS.horizontals) if (Math.abs(y - cy) <= half) return true;
  return false;
}

/** Can `mode` ('foot' or a vehicle kind id) stand at this point right now? */
export function canStand(x, y, mode, level) {
  if (x < 20 || y < 20 || x > WORLD.width - 20 || y > WORLD.height - 20) return false;
  if (!isChannel(x, y)) return true;
  // A channel: every vehicle floats, the walker is cut off at high water.
  if (mode !== 'foot') return true;
  return level < 0.72;
}

/** The pace multiplier at a point for the traveller's mode and this tide. */
export function paceAt(x, y, mode, level) {
  const channel = isChannel(x, y);
  if (mode === 'foot') {
    if (channel) return level < 0.4 ? 0.8 : 0.55;
    const region = regionAt(x, y);
    return FOOT_TERRAIN[region.terrain] ?? 1;
  }
  if (channel) {
    if (mode === 'skiff') return level < 0.4 ? 0.3 : 1;
    return level < 0.4 ? 0.62 : level >= 0.72 ? 0.55 : 0.78;
  }
  return 1;
}

/** The speed in pixels a second of the traveller at a point right now. */
export function speedAt(x, y, mode, level) {
  const channel = isChannel(x, y);
  if (mode === 'foot') return WALKER.speed * paceAt(x, y, mode, level);
  return vehicleSpeed(mode, channel) * paceAt(x, y, mode, level);
}

/** A one-line reading of the world rule for the HUD and the map legend. */
export function worldRuleLine(level) {
  if (channelsOpen(level)) return 'LOW WATER — causeways are wet salt: cross on foot or by cart';
  if (level >= 0.72) return 'HIGH WATER — causeways are deep: only the skiff crosses fast';
  return 'FLOODING — the walker wades, the skiff runs, the other wheels slow';
}

export function createWorld() {
  const state = {
    time: 0,
    player: { x: START.x, y: START.y, facing: 0, moving: false, step: 0 },
    vehicle: null,          // station id, or null on foot
    vehicleKind: null,     // 'skiff' | 'glider' | 'cart'
    discovered: new Set(),
    relics: new Set(),
    regions: new Set(),
    questsDone: new Set(),
    activeQuest: QUESTS[0].id,
    nearLandmark: null,
    nearStation: null,
    nearRoute: null,
    waypoint: null,
    notice: null,          // { text, tone, until }
    distanceWalked: 0,
    tidesCrossed: 0,
    blockedFlash: 0,
    lastRegion: null,
  };

  function reset() {
    state.time = 0;
    state.player.x = START.x;
    state.player.y = START.y;
    state.player.facing = 0;
    state.player.moving = false;
    state.player.step = 0;
    state.vehicle = null;
    state.vehicleKind = null;
    state.discovered.clear();
    state.relics.clear();
    state.regions.clear();
    state.questsDone.clear();
    state.activeQuest = QUESTS[0].id;
    state.nearLandmark = null;
    state.nearStation = null;
    state.nearRoute = null;
    state.waypoint = null;
    state.notice = null;
    state.distanceWalked = 0;
    state.tidesCrossed = 0;
    state.blockedFlash = 0;
    state.lastRegion = regionAt(START.x, START.y).id;
    state.regions.add(state.lastRegion);
  }

  function announce(text, tone = 'info') {
    state.notice = { text, tone, until: state.time + 4.5 };
  }

  function mode() {
    return state.vehicleKind || 'foot';
  }

  function level() {
    return tideLevel(state.time);
  }

  function reach() {
    return state.vehicleKind === 'cart' ? 300 : 210;
  }

  /** Landmarks seen from here: within reach, or already known. */
  function scan() {
    let near = null;
    let nearDist = reach();
    for (const lm of LANDMARKS) {
      const d = Math.hypot(lm.x - state.player.x, lm.y - state.player.y);
      if (d <= nearDist) {
        nearDist = d;
        near = lm;
      }
    }
    state.nearLandmark = near;
    state.nearStation = stationAt(state.player.x, state.player.y, state.vehicle ? 70 : 95);
    const region = regionAt(state.player.x, state.player.y);
    if (region.id !== state.lastRegion) {
      state.lastRegion = region.id;
      state.regions.add(region.id);
    }
  }

  function collectLandmark(lm) {
    let events = EVENT_NONE;
    if (!state.discovered.has(lm.id)) {
      state.discovered.add(lm.id);
      state.regions.add(lm.region);
      events |= EVENT_DISCOVERED;
      announce(`Discovered ${lm.name} — ${lm.blurb}`, 'discover');
    }
    const relic = relicForLandmark(lm.id);
    if (relic && !state.relics.has(relic.id)) {
      state.relics.add(relic.id);
      events |= EVENT_RELIC;
      announce(`Relic found: ${relic.name}. ${relic.blurb}`, 'relic');
      const quest = questForRegion(lm.region);
      if (quest && !state.questsDone.has(quest.id)) {
        const done = questProgress(quest, state.relics);
        if (done >= quest.relics.length) {
          state.questsDone.add(quest.id);
          events |= EVENT_QUEST;
          announce(`Task complete: ${quest.title}. You are now a ${quest.titleEarned}.`, 'quest');
          const next = QUESTS.find((q) => !state.questsDone.has(q.id));
          state.activeQuest = next ? next.id : null;
        }
      }
    }
    return events;
  }

  /** Step one fixed tick. `input` is { dx, dy } each -1..1. */
  function step(dt, input) {
    state.time += dt;
    const lvl = level();
    const m = mode();
    let events = EVENT_NONE;

    let dx = input ? input.dx : 0;
    let dy = input ? input.dy : 0;
    const len = Math.hypot(dx, dy);
    if (len > 1.0001) {
      dx /= len;
      dy /= len;
    }
    const moving = len > 0.01;
    state.player.moving = moving;
    if (moving) {
      state.player.facing = Math.atan2(dy, dx);
      state.player.step += dt * (m === 'foot' ? 9 : 12);
    }

    if (moving) {
      const px = state.player.x;
      const py = state.player.y;
      const speed = speedAt(px, py, m, lvl);
      const nx = px + dx * speed * dt;
      const ny = py + dy * speed * dt;
      let moved = false;
      if (canStand(nx, ny, m, lvl)) {
        state.player.x = nx;
        state.player.y = ny;
        moved = true;
      } else if (canStand(nx, py, m, lvl)) {
        state.player.x = nx;
        moved = true;
      } else if (canStand(px, ny, m, lvl)) {
        state.player.y = ny;
        moved = true;
      }
      if (moved) {
        state.distanceWalked += Math.hypot(state.player.x - px, state.player.y - py);
      } else if (isChannel(nx, ny) && m === 'foot' && lvl >= 0.72) {
        events |= EVENT_BLOCKED_WATER;
        state.blockedFlash = state.time;
      }
    }

    const wasChannel = isChannel(state.player.x, state.player.y);
    if (state.discovered.size > 0 && wasChannel && moving) state.tidesCrossed += 0;

    scan();
    if (state.nearLandmark) events |= collectLandmark(state.nearLandmark);

    if (state.notice && state.time > state.notice.until) state.notice = null;
    return events;
  }

  /** Board the vehicle moored at the station under the traveller. */
  function board() {
    if (state.vehicle) return EVENT_NONE;
    if (!state.nearStation) return EVENT_NONE;
    state.vehicle = state.nearStation.id;
    state.vehicleKind = state.nearStation.kind;
    const kind = kindOf(state.nearStation.kind);
    announce(`Boarded the ${kind.name} — ${kind.line}`, 'info');
    return EVENT_BOARDED;
  }

  /** Step off the vehicle; refused when the water is too high to stand in. */
  function disembark() {
    if (!state.vehicle) return EVENT_NONE;
    if (!canStand(state.player.x, state.player.y, 'foot', level())) {
      announce('The water is too high to step off here — find shallows or land.', 'warn');
      return EVENT_BLOCKED_WATER;
    }
    state.vehicle = null;
    state.vehicleKind = null;
    announce('On foot again.', 'info');
    return EVENT_DISEMBARKED;
  }

  /** E on foot boards; E in a vehicle steps off. */
  function interact() {
    return state.vehicle ? disembark() : board();
  }

  function setWaypoint(x, y) {
    state.waypoint = { x, y };
  }

  function currentPhase() {
    return tidePhase(state.time);
  }

  reset();
  return {
    state,
    reset,
    step,
    board,
    disembark,
    interact,
    setWaypoint,
    level,
    mode,
    phase: currentPhase,
    announce,
    landmarkById,
    relicForLandmark,
    relicCount: () => state.relics.size,
    discoveryCount: () => state.discovered.size,
    stations: VEHICLE_STATIONS,
    relics: RELICS,
    quests: QUESTS,
  };
}
