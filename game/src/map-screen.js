// The full map screen (M): the whole Saltmere in one frame — eight named
// regions, twenty-four landmarks, twenty-seven routes, the traveller, and a legend.
// Clicking on the map sets a waypoint in the world. A dark ink header and
// sidebar frame the bright chart.

import { VIEW, FONT, CENSUS, WORLD, THEME } from './config.js';
import { REGIONS } from './regions.js';
import { LANDMARKS } from './landmarks.js';
import { ROUTES } from './routes.js';
import { QUESTS } from './quests.js';
import { tidePhase, formatClock } from './tide.js';
import { worldRuleLine, isChannel } from './world.js';
import { drawMinimap } from './hud.js';

export const MAP_RECT = { x: 32, y: 104, w: 880, h: 600 };
const SIDEBAR = { x: 928, y: 104, w: 336, h: 600 };

export function mapScreenToWorld(sx, sy) {
  if (sx < MAP_RECT.x || sy < MAP_RECT.y || sx > MAP_RECT.x + MAP_RECT.w || sy > MAP_RECT.y + MAP_RECT.h) return null;
  return {
    x: ((sx - MAP_RECT.x) / MAP_RECT.w) * WORLD.width,
    y: ((sy - MAP_RECT.y) / MAP_RECT.h) * WORLD.height,
  };
}

export function drawMapScreen(ctx, world, time) {
  const state = world.state;
  const phase = tidePhase(state.time);

  // backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  bg.addColorStop(0, '#f7f1df');
  bg.addColorStop(1, '#efe4c6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);

  // ---- header band ----
  ctx.save();
  ctx.fillStyle = THEME.panel;
  ctx.fillRect(0, 0, VIEW.width, 92);
  ctx.fillStyle = THEME.panelLine;
  ctx.fillRect(0, 90, VIEW.width, 2);
  ctx.textBaseline = 'top';
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `700 34px ${FONT.display}`;
  ctx.fillText('MAP OF THE SALTMERE', 32, 10);
  ctx.font = `15px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText(`${CENSUS.regions} regions · ${CENSUS.landmarks} landmarks · ${CENSUS.relics} relics · ${CENSUS.tasks} tasks · ${CENSUS.vehicles} vehicles · ${CENSUS.routes} routes · ${CENSUS.causeways} tidal causeways`, 32, 58);
  ctx.fillStyle = THEME.accent;
  ctx.font = `700 18px ${FONT.body}`;
  ctx.fillText(`${phase.name} · ${formatClock(phase.toTurn)} to ${phase.nextName}`, 806, 14);
  ctx.font = `14px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText(worldRuleLine(phase.level), 806, 44);
  ctx.restore();

  // ---- the chart ----
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(MAP_RECT.x, MAP_RECT.y, MAP_RECT.w, MAP_RECT.h, 14);
  ctx.clip();
  ctx.fillStyle = '#48b0bf';
  ctx.fillRect(MAP_RECT.x, MAP_RECT.y, MAP_RECT.w, MAP_RECT.h);
  const sx = MAP_RECT.w / WORLD.width;
  const sy = MAP_RECT.h / WORLD.height;
  const tx = (x) => MAP_RECT.x + x * sx;
  const ty = (y) => MAP_RECT.y + y * sy;

  // islands
  for (const region of REGIONS) {
    const x = (region.col % 4) * 1600;
    const y = Math.floor(region.col / 4) * 2200;
    ctx.fillStyle = region.palette.ground;
    ctx.strokeStyle = region.palette.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tx(x), ty(y), 1540 * sx, 2140 * sy, 20);
    ctx.fill();
    ctx.stroke();
  }

  // tidal channels on the map, translucent water
  ctx.fillStyle = 'rgba(72, 176, 191, 0.30)';
  for (const cx of [1600, 3200, 4800]) ctx.fillRect(tx(cx - 60), MAP_RECT.y, 120 * sx, MAP_RECT.h);
  ctx.fillRect(MAP_RECT.x, ty(2200 - 60), MAP_RECT.w, 120 * sy);

  // routes
  for (const route of ROUTES) {
    ctx.strokeStyle = route.causeway ? '#e0a92a' : 'rgba(120, 92, 40, 0.75)';
    ctx.lineWidth = route.causeway ? 3 : 2;
    ctx.setLineDash(route.causeway ? [7, 5] : []);
    ctx.beginPath();
    route.points.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(tx(x), ty(y));
      else ctx.lineTo(tx(x), ty(y));
    });
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // region names, set at the top of each island so landmark labels stay clear
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const labelBoxes = [];
  for (const region of REGIONS) {
    const rx = (region.col % 4) * 1600 + 770;
    const ry = region.row * 2200 + 190;
    const name = region.short.toUpperCase();
    ctx.save();
    ctx.font = `700 18px ${FONT.display}`;
    const tw = ctx.measureText(name).width;
    labelBoxes.push({ x0: tx(rx) - tw / 2 - 4, x1: tx(rx) + tw / 2 + 4, y0: ty(ry) - 12, y1: ty(ry) + 12 });
    ctx.fillStyle = 'rgba(30, 38, 52, 0.82)';
    ctx.fillText(name, tx(rx), ty(ry));
    ctx.restore();
  }

  // landmark dots are drawn first and remembered, so no label is set on one
  const dotBoxes = LANDMARKS.map((lm) => ({ x0: tx(lm.x) - 8, x1: tx(lm.x) + 8, y0: ty(lm.y) - 8, y1: ty(lm.y) + 8 }));
  // reserve the traveller and the waypoint too: no label lands on them
  const youX = tx(state.player.x);
  const youY = ty(state.player.y);
  dotBoxes.push({ x0: youX - 16, x1: youX + 16, y0: youY - 16, y1: youY + 32 });
  if (state.waypoint) {
    const wx = tx(state.waypoint.x);
    const wy = ty(state.waypoint.y);
    dotBoxes.push({ x0: wx - 13, x1: wx + 13, y0: wy - 14, y1: wy + 12 });
  }
  const hitsAny = (box) => labelBoxes.concat(dotBoxes).some((b) => box.x0 < b.x1 && box.x1 > b.x0 && box.y0 < b.y1 && box.y1 > b.y0);

  // landmarks (each label gets a paper pill and a collision-avoidance pass:
  // above, below, further out)
  for (const lm of LANDMARKS) {
    const known = state.discovered.has(lm.id);
    const px = tx(lm.x);
    const py = ty(lm.y);
    ctx.beginPath();
    ctx.arc(px, py, known ? 5.5 : 4, 0, Math.PI * 2);
    ctx.fillStyle = known ? '#e0a239' : 'rgba(30, 38, 52, 0.45)';
    ctx.fill();
    ctx.strokeStyle = '#f7f1df';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.font = `${known ? '700' : 'italic'} 12px ${FONT.body}`;
    ctx.textBaseline = 'middle';
    const tw = ctx.measureText(lm.name).width;
    const flip = px > MAP_RECT.x + MAP_RECT.w - 120;
    const lx = px + (flip ? -8 : 8);
    const align = flip ? 'right' : 'left';
    const x0 = flip ? lx - tw : lx;
    const candidates = [py - 11, py + 13, py - 24, py + 26, py - 37, py + 39];
    let ly = candidates[0];
    for (const cand of candidates) {
      const box = { x0: x0 - 4, x1: x0 + tw + 4, y0: cand - 8, y1: cand + 8 };
      if (!hitsAny(box)) { ly = cand; break; }
    }
    labelBoxes.push({ x0: x0 - 4, x1: x0 + tw + 4, y0: ly - 8, y1: ly + 8 });
    // a light paper pill keeps route lines from striking through the name
    ctx.fillStyle = 'rgba(247, 241, 223, 0.88)';
    ctx.beginPath();
    ctx.roundRect(x0 - 4, ly - 8, tw + 8, 16, 4);
    ctx.fill();
    ctx.textAlign = align;
    ctx.fillStyle = known ? '#1e2634' : 'rgba(30, 38, 52, 0.86)';
    ctx.fillText(lm.name, lx, ly);
  }

  // traveller
  const px = tx(state.player.x);
  const py = ty(state.player.y);
  ctx.beginPath();
  ctx.arc(px, py, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#2f8f9d';
  ctx.fill();
  ctx.strokeStyle = '#f7f1df';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.font = `700 13px ${FONT.body}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(247, 241, 223, 0.9)';
  ctx.strokeText('YOU', px, py + 21);
  ctx.fillStyle = '#1e2634';
  ctx.fillText('YOU', px, py + 21);

  // waypoint
  if (state.waypoint) {
    const wx = tx(state.waypoint.x);
    const wy = ty(state.waypoint.y);
    ctx.strokeStyle = '#c6542c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wx, wy - 10);
    ctx.lineTo(wx + 9, wy + 8);
    ctx.lineTo(wx - 9, wy + 8);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = THEME.panelLine;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(MAP_RECT.x, MAP_RECT.y, MAP_RECT.w, MAP_RECT.h, 14);
  ctx.stroke();

  // ---- sidebar ----
  ctx.save();
  ctx.fillStyle = THEME.panel;
  ctx.strokeStyle = THEME.panelLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(SIDEBAR.x, SIDEBAR.y, SIDEBAR.w, SIDEBAR.h, 14);
  ctx.fill();
  ctx.stroke();
  const sx0 = SIDEBAR.x + 16;
  ctx.textBaseline = 'top';
  ctx.fillStyle = THEME.accent;
  ctx.font = `700 18px ${FONT.display}`;
  ctx.fillText('THE EIGHT REGIONS', sx0, SIDEBAR.y + 14);
  let y = SIDEBAR.y + 48;
  for (const region of REGIONS) {
    const visited = state.regions.has(region.id);
    ctx.fillStyle = region.palette.ground;
    ctx.strokeStyle = THEME.onPanel;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(sx0, y - 2, 20, 20, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = visited ? THEME.onPanel : THEME.onPanelSoft;
    ctx.font = `700 15px ${FONT.body}`;
    ctx.fillText(region.name, sx0 + 28, y);
    ctx.font = `12px ${FONT.body}`;
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.fillText(visited ? `visited · ${region.terrain}` : region.terrain, sx0 + 28, y + 19);
    y += 43;
  }

  // legend
  ctx.fillStyle = THEME.accent;
  ctx.font = `700 16px ${FONT.display}`;
  ctx.fillText('LEGEND', sx0, SIDEBAR.y + 392);
  ctx.font = `13px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  const legend = [
    '● gold  landmark discovered',
    '● grey  landmark not yet found',
    '— gold dashes  tidal causeway',
    '▲ red  your waypoint (click map)',
    '● teal  you, right now',
  ];
  legend.forEach((line, i) => ctx.fillText(line, sx0, SIDEBAR.y + 418 + i * 22));

  // stats
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `700 14px ${FONT.body}`;
  ctx.fillText(`Relics ${state.relics.size}/${CENSUS.relics} · Tasks ${state.questsDone.size}/${CENSUS.tasks} · ${Math.round(state.distanceWalked / 10)} m walked`, sx0, SIDEBAR.y + 546);
  ctx.restore();
  void time;
  void QUESTS;
  void isChannel;
  void drawMinimap;
}
