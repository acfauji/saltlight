// SALTLIGHT — the entry point: wires input to the world, runs the fixed-step
// simulation, and paints the active screen (title, world, map or journal).

import { VIEW, WORLD, STEP, PALETTE, FONT, CENSUS, overlapsHud } from './config.js';
import {
  createWorld, isChannel, canStand, EVENT_BLOCKED_WATER,
} from './world.js';
import { tidePhase } from './tide.js';
import { createTerrainLayer, drawRouteNames, drawTideOverlay, drawCausewayMarks } from './art.js';
import { drawLandmark, drawStation, drawTraveller, drawVehicle } from './landmark-art.js';
import { drawHud } from './hud.js';
import { drawMapScreen, mapScreenToWorld } from './map-screen.js';
import { drawJournalScreen } from './journal-screen.js';
import { drawTitleScreen } from './title-screen.js';
import { SCENES, applyScene } from './scenes.js';
import { LANDMARKS } from './landmarks.js';
import { VEHICLE_STATIONS } from './vehicles.js';

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const shot = shotName && SCENES[shotName] ? SCENES[shotName] : null;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const world = createWorld();
let terrain = null;
try {
  terrain = createTerrainLayer();
} catch (err) {
  terrain = null;
  console.error('SALTLIGHT terrain layer failed', err);
}

let screen = 'title';
let frozen = false;
let started = false;
let lastTime = 0;
let accumulator = 0;
let renderTime = 0;

if (shot) {
  applyScene(world, shot);
  screen = shot.screen || 'world';
  frozen = true;
  started = true;
  world.state.player.facing = shot.player ? shot.player.facing ?? 0 : 0;
} else {
  screen = 'title';
}

const keys = new Set();

function say(text) {
  if (statusEl) statusEl.textContent = text;
}

function updateStatus() {
  const s = world.state;
  const phase = tidePhase(s.time);
  say(`${phase.name}. Relics ${s.relics.size}/${CENSUS.relics}. Tasks ${s.questsDone.size}/${CENSUS.tasks}. Screen: ${screen}.`);
}

const MOVE = {
  ArrowUp: [0, -1], KeyW: [0, -1],
  ArrowDown: [0, 1], KeyS: [0, 1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0],
  ArrowRight: [1, 0], KeyD: [1, 0],
};

window.addEventListener('keydown', (e) => {
  if (MOVE[e.code] || e.code === 'Space') e.preventDefault();
  if (e.repeat) {
    keys.add(e.code);
    return;
  }
  keys.add(e.code);

  if (screen === 'title') {
    if (e.code === 'Enter' || e.code === 'Space') {
      began();
    }
    return;
  }
  if (e.code === 'KeyM') {
    screen = screen === 'map' ? 'world' : 'map';
    updateStatus();
  } else if (e.code === 'KeyJ') {
    screen = screen === 'journal' ? 'world' : 'journal';
    updateStatus();
  } else if (e.code === 'Escape') {
    screen = 'world';
    updateStatus();
  } else if (e.code === 'KeyE') {
    if (screen === 'world') {
      world.interact();
      updateStatus();
    }
  } else if (e.code === 'KeyQ') {
    if (screen === 'world') {
      world.disembark();
      updateStatus();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

function began() {
  if (started) return;
  started = true;
  screen = 'world';
  updateStatus();
}

canvas.addEventListener('click', (e) => {
  if (screen === 'title') {
    began();
    return;
  }
  if (screen === 'map') {
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * VIEW.width;
    const sy = ((e.clientY - rect.top) / rect.height) * VIEW.height;
    const point = mapScreenToWorld(sx, sy);
    if (point) {
      world.setWaypoint(point.x, point.y);
      world.announce('Waypoint set on the map.', 'info');
      updateStatus();
    }
  }
});

function inputVector() {
  let dx = 0;
  let dy = 0;
  for (const code of keys) {
    if (screen === 'world' && MOVE[code]) {
      dx += MOVE[code][0];
      dy += MOVE[code][1];
    }
  }
  return { dx, dy };
}

function cameraFor(player) {
  return {
    x: Math.max(0, Math.min(WORLD.width - VIEW.width, player.x - VIEW.width / 2)),
    y: Math.max(0, Math.min(WORLD.height - VIEW.height, player.y - VIEW.height / 2)),
    w: VIEW.width,
    h: VIEW.height,
  };
}

function renderWorldStage(view) {
  const state = world.state;

  for (const landmark of LANDMARKS) {
    // Only draw a landmark (and its name plate) when the whole plate fits in view
    // and is not tucked under a HUD card, so a label is never sliced or hidden.
    if (landmark.x < view.x + 115 || landmark.x > view.x + view.w - 115) continue;
    if (landmark.y < view.y + 20 || landmark.y > view.y + view.h - 80) continue;
    if (overlapsHud(landmark.x - view.x - 115, landmark.y - view.y + 40, 230, 30)) continue;
    drawLandmark(ctx, landmark, {
      discovered: state.discovered.has(landmark.id),
      near: state.nearLandmark && state.nearLandmark.id === landmark.id,
      time: state.time,
    });
  }

  for (const station of VEHICLE_STATIONS) {
    if (station.x < view.x + 110 || station.x > view.x + view.w - 110) continue;
    if (station.y < view.y + 110 || station.y > view.y + view.h - 40) continue;
    if (overlapsHud(station.x - view.x - 105, station.y - view.y + 40, 210, 34)) continue;
    drawStation(ctx, station, {
      near: state.nearStation && state.nearStation.id === station.id,
      occupied: state.vehicle === station.id,
      time: state.time,
    });
  }

  if (state.vehicleKind) {
    drawVehicle(ctx, state.vehicleKind, state.player.x, state.player.y, {
      time: state.time, riding: true, facing: state.player.facing,
    });
  }
  drawTraveller(ctx, state.player, state.vehicleKind, state.time);
}

function render() {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  if (screen === 'title') {
    drawTitleScreen(ctx, renderTime, started);
    return;
  }
  if (screen === 'map') {
    drawMapScreen(ctx, world, renderTime);
    return;
  }
  if (screen === 'journal') {
    drawJournalScreen(ctx, world, renderTime);
    return;
  }
  // world
  const state = world.state;
  const view = cameraFor(state.player);
  const level = world.level();
  if (terrain) ctx.drawImage(terrain, view.x, view.y, VIEW.width, VIEW.height, 0, 0, VIEW.width, VIEW.height);
  else {
    ctx.fillStyle = PALETTE.sea;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  }
  ctx.save();
  ctx.translate(-view.x, -view.y);
  drawTideOverlay(ctx, view, level, state.time);
  drawCausewayMarks(ctx, view, level);
  drawRouteNames(ctx, view);
  if (state.waypoint) {
    const { x, y } = state.waypoint;
    ctx.save();
    ctx.strokeStyle = '#c6542c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y + 18);
    ctx.lineTo(x, y - 42);
    ctx.stroke();
    ctx.fillStyle = '#c6542c';
    ctx.beginPath();
    ctx.moveTo(x, y - 42);
    ctx.lineTo(x + 30, y - 30);
    ctx.lineTo(x, y - 18);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  renderWorldStage(view);
  ctx.restore();
  drawHud(ctx, world, state.time);
}

function tick(now) {
  if (!lastTime) lastTime = now;
  const dt = Math.min(0.25, (now - lastTime) / 1000);
  lastTime = now;
  renderTime += dt;

  if (!frozen) {
    accumulator += dt;
    let guard = 0;
    while (accumulator >= STEP && guard < 6) {
      const input = screen === 'world' ? inputVector() : { dx: 0, dy: 0 };
      const events = world.step(STEP, input);
      if (events & EVENT_BLOCKED_WATER) {
        world.announce('The tide is too high to cross here on foot — find a skiff or wait for low water.', 'warn');
      }
      accumulator -= STEP;
      guard += 1;
    }
    if (guard >= 6) accumulator = 0;
  }

  render();
  requestAnimationFrame(tick);
}

// Debug handle for local verification and headless checks.
window.__salto = {
  world,
  get screen() { return screen; },
  setScreen(name) { screen = name; updateStatus(); },
  shot: shotName,
  begin: began,
  isChannel,
  canStand,
};

updateStatus();
requestAnimationFrame(tick);
