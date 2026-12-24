// The in-game HUD: tide gauge, region line, minimap, active task tracker,
// vehicle readout, landmark banner and the census footer. Drawn in screen
// space over the world view; every panel is a dark ink card with cream
// lettering so each block reads crisply at thumbnail size.

import { VIEW, PALETTE, FONT, CENSUS, CONTROLS, THEME } from './config.js';
import { REGIONS, regionAt } from './regions.js';
import { LANDMARKS, landmarkById } from './landmarks.js';
import { QUESTS, questById, questProgress } from './quests.js';
import { relicById } from './items.js';
import { kindOf } from './vehicles.js';
import { tidePhase, formatClock, channelsOpen } from './tide.js';
import { worldRuleLine, isChannel } from './world.js';
import { plate } from './landmark-art.js';

function panel(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = THEME.panel;
  ctx.strokeStyle = THEME.panelLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

let minimapCanvas = null;

function buildMinimap() {
  const w = 232;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#48b0bf';
  ctx.fillRect(0, 0, w, h);
  const sx = w / 6400;
  const sy = h / 4400;
  for (const r of REGIONS) {
    const x = (r.col % 4) * 1600;
    const y = Math.floor(r.col / 4) * 2200;
    ctx.fillStyle = r.palette.ground;
    ctx.fillRect(x * sx + 1, y * sy + 1, 1540 * sx - 2, 2140 * sy - 2);
  }
  minimapCanvas = canvas;
}

/** Draw the minimap in a box at (x, y). */
export function drawMinimap(ctx, world, x, y, w, h) {
  if (!minimapCanvas) buildMinimap();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.clip();
  ctx.drawImage(minimapCanvas, x, y, w, h);
  const sx = w / 6400;
  const sy = h / 4400;
  // landmarks
  for (const lm of LANDMARKS) {
    const px = x + lm.x * sx;
    const py = y + lm.y * sy;
    const known = world.state.discovered.has(lm.id);
    ctx.beginPath();
    ctx.arc(px, py, known ? 3 : 2, 0, Math.PI * 2);
    ctx.fillStyle = known ? '#e0a239' : 'rgba(30, 38, 52, 0.35)';
    ctx.fill();
  }
  // waypoint
  if (world.state.waypoint) {
    ctx.strokeStyle = '#c6542c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + world.state.waypoint.x * sx, y + world.state.waypoint.y * sy, 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  // player
  const px = x + world.state.player.x * sx;
  const py = y + world.state.player.y * sy;
  ctx.fillStyle = '#1e2634';
  ctx.beginPath();
  ctx.arc(px, py, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = THEME.panelLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.stroke();
}

/** The tide gauge: a little water bar, the phase name and the time to the turn. */
export function drawTideGauge(ctx, x, y, w, phase) {
  const h = 18;
  ctx.save();
  ctx.fillStyle = '#dcefed';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 6);
  ctx.fill();
  ctx.stroke();
  const fill = Math.max(0.05, phase.level) * (w - 4);
  ctx.fillStyle = phase.level >= 0.72 ? '#2a8ea2' : phase.level >= 0.4 ? '#48b0bf' : '#8fd0da';
  ctx.beginPath();
  ctx.roundRect(x + 2, y + 2, fill, h - 4, 4);
  ctx.fill();
  // low / high marks
  ctx.strokeStyle = 'rgba(30, 38, 52, 0.5)';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x + w * 0.4, y);
  ctx.lineTo(x + w * 0.4, y + h);
  ctx.moveTo(x + w * 0.72, y);
  ctx.lineTo(x + w * 0.72, y + h);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

/** Draw the whole HUD over the world. */
export function drawHud(ctx, world, time) {
  const state = world.state;
  const phase = tidePhase(state.time);
  const region = regionAt(state.player.x, state.player.y);

  // ---- top-left: name, region, tide rule ----
  panel(ctx, 18, 14, 452, 158);
  ctx.save();
  ctx.textBaseline = 'top';
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `700 30px ${FONT.display}`;
  ctx.fillText('SALTLIGHT', 34, 24);
  ctx.font = `700 15px ${FONT.body}`;
  ctx.fillStyle = THEME.accent;
  ctx.fillText('THE SALTWATER ISLAND', 214, 37);
  ctx.font = `700 21px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanel;
  ctx.fillText(region.name, 34, 62);
  ctx.font = `16px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText(`Relics ${state.relics.size}/${CENSUS.relics} · Landmarks ${state.discovered.size}/${CENSUS.landmarks} · Tasks ${state.questsDone.size}/${CENSUS.tasks}`, 34, 88);
  ctx.font = `700 17px ${FONT.body}`;
  ctx.fillStyle = THEME.accent;
  ctx.fillText(`${phase.name}  ·  ${formatClock(phase.toTurn)} to ${phase.nextName}`, 34, 114);
  drawTideGauge(ctx, 34, 140, 260, phase);
  ctx.font = `14px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText(channelsOpen(phase.level) ? 'CHANNELS: OPEN' : phase.level >= 0.72 ? 'CHANNELS: DEEP' : 'CHANNELS: WADING', 314, 136);
  ctx.restore();

  // ---- top-right: minimap ----
  const mx = 1020;
  const my = 14;
  panel(ctx, mx - 10, my - 2, 252, 246);
  ctx.save();
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `700 15px ${FONT.body}`;
  ctx.textBaseline = 'top';
  ctx.fillText('MAP', mx, my + 2);
  ctx.font = `13px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText('● landmark  ● you  ○ unknown', mx, my + 20);
  drawMinimap(ctx, world, mx, my + 40, 232, 156);
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `13px ${FONT.body}`;
  const rule = phase.level < 0.4 ? 'LOW WATER — walk or cart'
    : phase.level >= 0.72 ? 'HIGH WATER — skiff only'
    : 'FLOODING — the walker wades';
  ctx.fillText(rule, mx, my + 199);
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText('M: full map · click to waypoint', mx, my + 217);
  ctx.restore();
  void worldRuleLine;

  // ---- landmark banner (top centre, in the gap between the two top cards) ----
  if (state.nearLandmark) {
    const lm = state.nearLandmark;
    const bw = 520;
    const bx = 480;
    const by = 20;
    panel(ctx, bx, by, bw, 76);
    ctx.save();
    ctx.textBaseline = 'top';
    ctx.fillStyle = THEME.accent;
    ctx.font = `700 14px ${FONT.body}`;
    ctx.fillText(state.discovered.has(lm.id) ? 'LANDMARK' : 'NEW LANDMARK', bx + 18, by + 8);
    ctx.fillStyle = THEME.onPanel;
    ctx.font = `700 26px ${FONT.display}`;
    ctx.fillText(lm.name, bx + 18, by + 22);
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.font = `14px ${FONT.body}`;
    const blurb = lm.blurb.length > 68 ? `${lm.blurb.slice(0, 66)}…` : lm.blurb;
    ctx.fillText(blurb, bx + 18, by + 54);
    ctx.restore();
  }

  // ---- bottom-left: active task ----
  const quest = state.activeQuest ? questById(state.activeQuest) : null;
  panel(ctx, 18, 486, 452, 176);
  ctx.save();
  ctx.textBaseline = 'top';
  ctx.fillStyle = THEME.accent;
  ctx.font = `700 14px ${FONT.body}`;
  ctx.fillText('ACTIVE TASK', 34, 496);
  if (quest) {
    ctx.fillStyle = THEME.onPanel;
    ctx.font = `700 24px ${FONT.display}`;
    ctx.fillText(quest.title, 34, 514);
    let line = 552;
    ctx.font = `700 17px ${FONT.body}`;
    for (const relicId of quest.relics) {
      const relic = relicById(relicId);
      const landmark = landmarkById(relic.landmark);
      const done = state.relics.has(relicId);
      ctx.fillStyle = done ? THEME.good : THEME.onPanel;
      ctx.fillText(`${done ? '✔' : '○'} ${relic.name} — ${landmark.name}`, 34, line);
      line += 26;
    }
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.font = `15px ${FONT.body}`;
    ctx.fillText(`Progress ${questProgress(quest, state.relics)}/${quest.relics.length} · reward title: ${quest.titleEarned}`, 34, line + 4);
  } else {
    ctx.fillStyle = THEME.onPanel;
    ctx.font = `700 22px ${FONT.display}`;
    ctx.fillText(`All ${CENSUS.tasks} tasks complete`, 34, 520);
    ctx.font = `16px ${FONT.body}`;
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.fillText('The Saltmere has nothing left to ask of you.', 34, 556);
  }
  ctx.restore();

  // ---- bottom-right: mode / vehicle ----
  panel(ctx, 810, 502, 452, 160);
  ctx.save();
  ctx.textBaseline = 'top';
  const channel = isChannel(state.player.x, state.player.y);
  ctx.fillStyle = THEME.accent;
  ctx.font = `700 14px ${FONT.body}`;
  ctx.fillText('TRAVELLING', 826, 512);
  if (state.vehicleKind) {
    const kind = kindOf(state.vehicleKind);
    ctx.fillStyle = THEME.onPanel;
    ctx.font = `700 26px ${FONT.display}`;
    ctx.fillText(`${kind.name}`, 826, 530);
    ctx.font = `16px ${FONT.body}`;
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.fillText(kind.line, 826, 566);
    ctx.font = `700 16px ${FONT.body}`;
    ctx.fillStyle = THEME.onPanel;
    ctx.fillText(`Speed here: ${channel ? kind.channelSpeed : kind.landSpeed} px/s ${channel ? '· in a channel' : '· on land'}`, 826, 590);
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.font = `15px ${FONT.body}`;
    ctx.fillText('Q / E: step off the vehicle', 826, 618);
  } else {
    ctx.fillStyle = THEME.onPanel;
    ctx.font = `700 26px ${FONT.display}`;
    ctx.fillText('On foot', 826, 530);
    ctx.font = `16px ${FONT.body}`;
    ctx.fillStyle = THEME.onPanelSoft;
    const footLine = channel
      ? (phase.level >= 0.72 ? 'High water: the channels are a wall on foot.' : 'Wading a channel — slower than the bank.')
      : 'Follow a route — or find a vehicle to cross a channel.';
    ctx.fillText(footLine, 826, 566);
    ctx.font = `700 16px ${FONT.body}`;
    ctx.fillStyle = THEME.accent;
    ctx.fillText(state.nearStation ? `[E] Board the ${kindOf(state.nearStation.kind).name}` : 'No vehicle in reach', 826, 590);
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.font = `14px ${FONT.body}`;
    ctx.fillText('WASD / arrows move · E board · Q step off', 826, 616);
    ctx.fillText('M map · J journal · click map to waypoint', 826, 634);
  }
  ctx.restore();

  // ---- notice toast ----
  if (state.notice) {
    const text = state.notice.text.length > 88 ? `${state.notice.text.slice(0, 86)}…` : state.notice.text;
    ctx.save();
    ctx.font = `700 17px ${FONT.body}`;
    const tw = Math.min(760, ctx.measureText(text).width + 44);
    ctx.fillStyle = state.notice.tone === 'relic' ? 'rgba(255, 233, 168, 0.97)' : 'rgba(247, 241, 223, 0.97)';
    ctx.strokeStyle = 'rgba(30, 38, 52, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect((VIEW.width - tw) / 2, 108, tw, 40, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, VIEW.width / 2, 129);
    ctx.restore();
  }

  // ---- census footer ----
  ctx.save();
  ctx.fillStyle = THEME.panel;
  ctx.strokeStyle = THEME.panelLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(18, 676, 1244, 32, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `700 17px ${FONT.body}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const census = `${CENSUS.regions} REGIONS · ${CENSUS.landmarks} LANDMARKS · ${CENSUS.relics} RELICS · ${CENSUS.tasks} TASKS · ${CENSUS.vehicles} VEHICLES · ${CENSUS.routes} ROUTES · ${CENSUS.causeways} TIDAL CAUSEWAYS`;
  ctx.fillText(census, VIEW.width / 2, 693);
  ctx.restore();

  // landmark label helper kept exported for the map screen
  void plate;
  void QUESTS;
  void time;
  void CONTROLS;
}
