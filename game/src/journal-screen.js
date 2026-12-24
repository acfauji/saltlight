// The journal (J): who the traveller is, the sixteen relics carried or still
// out there, and the eight tasks of the Saltmere with their titles. Dark ink
// cards on the cream page so every block reads crisply at thumbnail size.

import { VIEW, FONT, CENSUS, THEME } from './config.js';
import { RELICS } from './items.js';
import { QUESTS, questProgress } from './quests.js';
import { LANDMARKS, landmarkById } from './landmarks.js';
import { REGIONS, regionById } from './regions.js';
import { drawTraveller } from './landmark-art.js';
import { tidePhase, formatClock } from './tide.js';

export function drawJournalScreen(ctx, world, time) {
  const state = world.state;
  const phase = tidePhase(state.time);

  const bg = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  bg.addColorStop(0, '#f7f1df');
  bg.addColorStop(1, '#efe4c6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);

  // ---- header band ----
  ctx.save();
  ctx.fillStyle = THEME.panel;
  ctx.fillRect(0, 0, VIEW.width, 88);
  ctx.fillStyle = THEME.panelLine;
  ctx.fillRect(0, 86, VIEW.width, 2);
  ctx.textBaseline = 'top';
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `700 34px ${FONT.display}`;
  ctx.fillText('SALTLIGHT JOURNAL', 32, 8);
  ctx.font = `15px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText('Wick, keeper of the Saltmere roads · relics, tasks and titles', 32, 56);
  ctx.fillStyle = THEME.accent;
  ctx.font = `700 18px ${FONT.body}`;
  ctx.fillText(`${phase.name} · ${formatClock(phase.toTurn)} to ${phase.nextName}`, 900, 22);
  ctx.restore();

  // ---- left: the traveller ----
  ctx.save();
  ctx.fillStyle = THEME.panel;
  ctx.strokeStyle = THEME.panelLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(32, 100, 360, 552, 14);
  ctx.fill();
  ctx.stroke();

  // a little stage for the character, drawn at 2.4x
  ctx.fillStyle = '#dfeee9';
  ctx.beginPath();
  ctx.roundRect(52, 118, 320, 228, 12);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(52, 118, 320, 228, 12);
  ctx.clip();
  ctx.fillStyle = '#a9d8d4';
  ctx.fillRect(52, 276, 320, 70);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.ellipse(86 + i * 52, 300 + (i % 2) * 18, 26, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.translate(212, 312);
  ctx.scale(2.4, 2.4);
  drawTraveller(ctx, { x: 0, y: 0, facing: 0, moving: false, step: 0 }, null, time);
  ctx.restore();

  ctx.fillStyle = THEME.onPanel;
  ctx.textBaseline = 'top';
  ctx.font = `700 26px ${FONT.display}`;
  ctx.fillText('WICK', 52, 358);
  ctx.font = `15px ${FONT.body}`;
  ctx.fillStyle = THEME.onPanelSoft;
  ctx.fillText('Keeper of the Saltmere causeways', 52, 390);

  const titles = QUESTS.filter((q) => state.questsDone.has(q.id)).map((q) => q.titleEarned);
  ctx.fillStyle = THEME.accent;
  ctx.font = `700 13px ${FONT.body}`;
  ctx.fillText('TITLES EARNED', 52, 420);
  if (titles.length === 0) {
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.font = `15px ${FONT.body}`;
    ctx.fillText('None yet — finish a task to earn your first.', 52, 444);
  } else {
    titles.forEach((title, i) => {
      ctx.fillStyle = THEME.onPanel;
      ctx.font = `700 16px ${FONT.body}`;
      ctx.fillText(`★ ${title}`, 52 + (i % 2) * 168, 442 + Math.floor(i / 2) * 26);
    });
  }

  const stats = [
    ['Relics carried', `${state.relics.size} / 16`],
    ['Landmarks found', `${state.discovered.size} / 16`],
    ['Tasks complete', `${state.questsDone.size} / 8`],
    ['Regions visited', `${state.regions.size} / 8`],
    ['Distance walked', `${Math.round(state.distanceWalked / 10)} m`],
  ];
  stats.forEach(([label, value], i) => {
    ctx.font = `15px ${FONT.body}`;
    ctx.fillStyle = THEME.onPanelSoft;
    ctx.fillText(label, 52, 500 + i * 26);
    ctx.fillStyle = THEME.onPanel;
    ctx.font = `700 15px ${FONT.body}`;
    ctx.fillText(value, 300, 500 + i * 26);
  });
  ctx.restore();

  // ---- middle: the sixteen relics ----
  ctx.save();
  ctx.textBaseline = 'top';
  ctx.fillStyle = THEME.panelSolid;
  ctx.font = `700 20px ${FONT.display}`;
  ctx.fillText(`THE RELICS  (${state.relics.size}/${CENSUS.relics})`, 416, 100);
  RELICS.forEach((relic, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 416 + col * 222;
    const y = 136 + row * 58;
    const found = state.relics.has(relic.id);
    ctx.fillStyle = found ? 'rgba(30, 38, 52, 0.95)' : 'rgba(30, 38, 52, 0.72)';
    ctx.strokeStyle = found ? THEME.panelLine : 'rgba(195, 205, 221, 0.35)';
    ctx.lineWidth = found ? 2 : 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, 208, 50, 10);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 26, y + 25, 17, 0, Math.PI * 2);
    ctx.fillStyle = found ? relic.color : '#5a6678';
    ctx.fill();
    ctx.fillStyle = found ? '#ffffff' : '#aab6c8';
    ctx.font = `700 18px ${FONT.body}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(relic.glyph, x + 26, y + 26);
    ctx.textAlign = 'left';
    ctx.fillStyle = found ? THEME.onPanel : '#c3cddd';
    ctx.font = `${found ? '700' : '400'} 14px ${FONT.body}`;
    const name = relic.name.length > 22 ? `${relic.name.slice(0, 21)}…` : relic.name;
    ctx.fillText(name, x + 50, y + 18);
    ctx.font = `12px ${FONT.body}`;
    ctx.fillStyle = found ? THEME.onPanelSoft : '#9fb0c6';
    const lm = landmarkById(relic.landmark);
    ctx.fillText(lm ? regionById(lm.region).name : '', x + 50, y + 35);
    ctx.textBaseline = 'top';
  });
  ctx.restore();

  // ---- right: the eight tasks ----
  ctx.save();
  ctx.textBaseline = 'top';
  ctx.fillStyle = THEME.panelSolid;
  ctx.font = `700 20px ${FONT.display}`;
  ctx.fillText(`THE EIGHT TASKS  (${state.questsDone.size}/${CENSUS.tasks})`, 878, 100);
  QUESTS.forEach((quest, i) => {
    const y = 136 + i * 62;
    const done = state.questsDone.has(quest.id);
    const active = state.activeQuest === quest.id;
    const progress = questProgress(quest, state.relics);
    ctx.fillStyle = done ? 'rgba(38, 76, 58, 0.95)' : active ? 'rgba(74, 58, 22, 0.95)' : 'rgba(30, 38, 52, 0.78)';
    ctx.strokeStyle = done ? THEME.good : active ? THEME.accent : 'rgba(247, 241, 223, 0.25)';
    ctx.lineWidth = active ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(878, y, 366, 54, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = done ? THEME.good : active ? THEME.accent : THEME.onPanel;
    ctx.font = `700 15px ${FONT.body}`;
    ctx.fillText(`${done ? '✔' : active ? '▶' : '○'} ${quest.title}`, 892, y + 8);
    ctx.font = `12px ${FONT.body}`;
    ctx.fillStyle = THEME.onPanelSoft;
    const region = regionById(quest.region);
    ctx.fillText(`${region.name} · ${progress}/2 relics${done ? ` · ${quest.titleEarned}` : active ? ' · active' : ''}`, 892, y + 30);
  });
  ctx.restore();

  // footer
  ctx.save();
  ctx.fillStyle = THEME.panel;
  ctx.fillRect(0, 668, VIEW.width, 52);
  ctx.fillStyle = THEME.panelLine;
  ctx.fillRect(0, 668, VIEW.width, 2);
  ctx.fillStyle = THEME.onPanel;
  ctx.font = `700 15px ${FONT.body}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText('J or Esc closes the journal  ·  M opens the map  ·  WASD / arrows to walk  ·  E to board or step off a vehicle', VIEW.width / 2, 695);
  ctx.restore();

  void LANDMARKS;
  void REGIONS;
}
