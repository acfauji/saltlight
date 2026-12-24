// The opening screen: the name of the world, its one law, and the controls.

import { VIEW, PALETTE, FONT, CENSUS, TIDE, CONTROLS } from './config.js';
import { drawIcon } from './landmark-art.js';

export function drawTitleScreen(ctx, time, started) {
  const bg = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  bg.addColorStop(0, '#fbf6e7');
  bg.addColorStop(1, '#e9e2c8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);

  // sea band along the bottom with drifting wave lines
  ctx.fillStyle = '#57bcc9';
  ctx.beginPath();
  ctx.moveTo(0, 588);
  for (let x = 0; x <= VIEW.width; x += 40) {
    const y = 588 + Math.sin(x * 0.012 + time * 1.2) * 10;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(VIEW.width, VIEW.height);
  ctx.lineTo(0, VIEW.height);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 9; i += 1) {
    const x = ((i * 173 + time * 30) % (VIEW.width + 200)) - 100;
    const y = 630 + (i % 3) * 26;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 40, y - 10, x + 80, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.textBaseline = 'top';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 104px ${FONT.display}`;
  ctx.fillText('SALTLIGHT', 78, 74);
  ctx.font = `700 30px ${FONT.display}`;
  ctx.fillStyle = PALETTE.goldDeep;
  ctx.fillText('An open world of eight tidal islands', 84, 196);
  ctx.font = `19px ${FONT.body}`;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('Walk, sail, glide, kite and drive a whole saltwater world as its tide rises and falls.', 84, 240);

  // the law panel
  ctx.fillStyle = 'rgba(255, 252, 240, 0.9)';
  ctx.strokeStyle = 'rgba(30, 38, 52, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(78, 288, 700, 132, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.goldDeep;
  ctx.font = `700 15px ${FONT.body}`;
  ctx.fillText('THE ONE LAW OF THE SALTMERE', 102, 304);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 22px ${FONT.body}`;
  ctx.fillText(`The tide turns every ${TIDE.period} seconds:`, 102, 328);
  ctx.font = `18px ${FONT.body}`;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('at low water the channels are wet salt — walk or drive across the causeways.', 102, 360);
  ctx.fillText('at high water the channels are deep — only the Tide Skiff crosses fast.', 102, 386);

  // census
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 16px ${FONT.body}`;
  ctx.fillText(`${CENSUS.regions} regions  ·  ${CENSUS.landmarks} landmarks  ·  ${CENSUS.relics} relics  ·  ${CENSUS.tasks} tasks  ·  ${CENSUS.vehicles} vehicles + on foot  ·  ${CENSUS.routes} routes  ·  ${CENSUS.causeways} tidal causeways`, 84, 444);

  // controls
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = `16px ${FONT.body}`;
  ctx.fillText(CONTROLS, 84, 484);
  ctx.font = `15px ${FONT.body}`;
  ctx.fillText('Find the two relics of any task to close it. Click the map (M) to set a waypoint.', 84, 512);

  // a row of landmark icons on the shore
  const icons = [
    ['lighthouse', '#2f8f9d', 880],
    ['bell', '#b98a33', 980],
    ['arch', '#a9713a', 1080],
    ['weighhouse', '#b9832f', 1180],
  ];
  for (const [kind, tone, x] of icons) {
    ctx.save();
    ctx.translate(x, 600);
    ctx.scale(0.72, 0.72);
    drawIcon(ctx, kind, tone, time);
    ctx.restore();
  }
  ctx.save();
  ctx.translate(840, 600);
  ctx.scale(0.72, 0.72);
  drawIcon(ctx, 'clock', '#c9806f', time);
  ctx.restore();
  ctx.save();
  ctx.translate(1270, 600);
  ctx.scale(0.5, 0.5);
  drawIcon(ctx, 'spire', '#5f86b0', time);
  ctx.restore();

  const pulse = 0.65 + 0.35 * Math.sin(time * 3);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#f7f1df';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(VIEW.width / 2 - 230, 668, 460, 44, 22);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 22px ${FONT.body}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(started ? 'Starting…' : 'Press Enter or click to begin', VIEW.width / 2, 691);
  ctx.restore();
}
