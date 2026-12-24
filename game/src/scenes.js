// Staged world states for the screenshot shots and for reproducible testing.
// A scene sets the clock, the traveller's place, the relics carried and the
// screen shown, so every render is deterministic.

import { QUESTS, questForRegion, questProgress } from './quests.js';
import { LANDMARKS, landmarkById } from './landmarks.js';

export const SCENES = {
  title: { screen: 'title' },
  hero: {
    screen: 'world',
    time: 6,
    player: { x: 1520, y: 860, facing: 0 },
    discovered: ['brinegate-light', 'gulls-post', 'sleeping-bell'],
    relics: ['beam-key', 'tideletter'],
    regions: ['brinegate', 'glasswake'],
    distanceWalked: 12480,
  },
  map: {
    screen: 'map',
    time: 18,
    player: { x: 2400, y: 1120, facing: 0 },
    discovered: ['brinegate-light', 'gulls-post', 'weighhouse', 'sleeping-bell', 'mirror-pans', 'salt-gardens', 'marrow-arch', 'rib-field'],
    relics: ['beam-key', 'tideletter', 'bell-clapper', 'sky-shard', 'brass-weight', 'salt-rake'],
    regions: ['brinegate', 'glasswake', 'marrow'],
    distanceWalked: 21460,
    waypoint: { x: 5200, y: 800 },
  },
  journal: {
    screen: 'journal',
    time: 36,
    player: { x: 2400, y: 1120, facing: 0 },
    discovered: ['brinegate-light', 'gulls-post', 'weighhouse', 'sleeping-bell', 'mirror-pans', 'salt-gardens', 'marrow-arch', 'rib-field', 'windharps', 'root-that-waits', 'tide-mill', 'anvil-stair', 'echo-wells'],
    relics: ['beam-key', 'tideletter', 'bell-clapper', 'sky-shard', 'brass-weight', 'salt-rake', 'arch-tooth', 'rib-flute', 'root-key', 'mill-gear', 'anvil-coin', 'echo-stone'],
    regions: ['brinegate', 'glasswake', 'marrow', 'mangrove', 'basalt'],
    distanceWalked: 43120,
  },
  task: {
    screen: 'world',
    time: 30,
    player: { x: 2690, y: 1330, facing: 0 },
    discovered: ['brinegate-light', 'sleeping-bell', 'mirror-pans'],
    relics: ['beam-key', 'bell-clapper'],
    regions: ['brinegate', 'glasswake'],
    distanceWalked: 18630,
    waypoint: { x: 2760, y: 1350 },
  },
  fleet: {
    screen: 'world',
    time: 78,
    player: { x: 1200, y: 930, facing: -0.4 },
    discovered: ['brinegate-light', 'gulls-post', 'sleeping-bell', 'mirror-pans'],
    relics: ['beam-key', 'tideletter', 'bell-clapper', 'sky-shard'],
    regions: ['brinegate', 'glasswake'],
    distanceWalked: 16220,
    vehicleKind: 'skiff',
  },
};

/** Put a world into a staged state. */
export function applyScene(world, scene) {
  const state = world.state;
  state.time = scene.time ?? 0;
  if (scene.player) {
    state.player.x = scene.player.x;
    state.player.y = scene.player.y;
    state.player.facing = scene.player.facing ?? 0;
    state.player.moving = false;
    state.player.step = 0;
  }
  state.discovered = new Set(scene.discovered || []);
  state.relics = new Set(scene.relics || []);
  state.regions = new Set(scene.regions || []);
  state.questsDone = new Set();
  for (const quest of QUESTS) {
    if (questProgress(quest, state.relics) >= quest.relics.length) state.questsDone.add(quest.id);
  }
  state.activeQuest = (QUESTS.find((q) => !state.questsDone.has(q.id)) || {}).id || null;
  state.distanceWalked = scene.distanceWalked ?? 0;
  state.waypoint = scene.waypoint ? { x: scene.waypoint.x, y: scene.waypoint.y } : null;
  state.vehicle = null;
  state.vehicleKind = scene.vehicleKind || null;
  state.notice = null;
  state.lastRegion = null;
  state.nearLandmark = null;
  state.nearStation = null;

  // Resolve the nearest landmark and station at the staged position.
  let near = null;
  let nearDist = 210;
  for (const lm of LANDMARKS) {
    const d = Math.hypot(lm.x - state.player.x, lm.y - state.player.y);
    if (d <= nearDist) {
      nearDist = d;
      near = lm;
    }
  }
  state.nearLandmark = near;
  state.lastRegion = null;
  void questForRegion;
  void landmarkById;
}
