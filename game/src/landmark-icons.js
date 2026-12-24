// The eight extra landmark icons: the third landmark of every region.
// Each icon is drawn standing on (0, 0) with its body rising into negative y,
// in the same ink-on-paper style as landmark-art.js. landmark-art.js calls
// drawExtraIcon for any icon kind its own switch does not know.

import { PALETTE } from './config.js';

function shadow(ctx, x, y, rx, ry) {
  ctx.fillStyle = PALETTE.shadow;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

const ICONS = {
  /** The Weighhouse: a low salt house with a hanging balance on its beam. */
  weighhouse(ctx, tone, time) {
    shadow(ctx, 0, 4, 52, 12);
    ctx.fillStyle = '#fdfbf3';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-44, 0);
    ctx.lineTo(-40, -52);
    ctx.lineTo(40, -52);
    ctx.lineTo(44, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(-52, -52);
    ctx.lineTo(0, -82);
    ctx.lineTo(52, -52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.fillRect(-12, -36, 24, 36);
    // the hanging balance
    const sway = Math.sin(time * 1.4) * 0.12;
    ctx.save();
    ctx.translate(0, -70);
    ctx.rotate(sway);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-30, 0);
    ctx.lineTo(30, 0);
    ctx.stroke();
    for (const sx of [-30, 30]) {
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, 22);
      ctx.stroke();
      ctx.fillStyle = tone;
      ctx.beginPath();
      ctx.arc(sx, 26, 9, 0, Math.PI);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  },

  /** The Salt Gardens: raked salt beds with a rake stuck in the last row. */
  saltgarden(ctx, tone, time) {
    shadow(ctx, 0, 6, 62, 14);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    for (let row = 0; row < 4; row += 1) {
      const y = -6 - row * 18;
      ctx.fillStyle = row % 2 === 0 ? '#fdfbf3' : tone;
      ctx.beginPath();
      ctx.roundRect(-58 + row * 3, y - 12, 112 - row * 6, 14, 6);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#fdfbf3';
    ctx.beginPath();
    ctx.roundRect(40, -96, 7, 88, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.roundRect(26, -104, 36, 12, 4);
    ctx.fill();
    ctx.stroke();
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(30 + i * 8, -92);
      ctx.lineTo(30 + i * 8, -70);
      ctx.stroke();
    }
    const glint = 0.5 + Math.sin(time * 2) * 0.5;
    ctx.fillStyle = `rgba(255,255,255,${0.4 + glint * 0.5})`;
    ctx.beginPath();
    ctx.arc(-30, -24, 5, 0, Math.PI * 2);
    ctx.fill();
  },

  /** The Rib Field: white ribs curving out of the dune. */
  ribs(ctx, tone, time) {
    shadow(ctx, 0, 4, 62, 14);
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.ellipse(0, 0, 62, 18, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.stroke();
    const heights = [-52, -86, -70, -96, -64, -82, -48];
    heights.forEach((h, i) => {
      const x = -48 + i * 16;
      const lean = Math.sin(time * 0.8 + i) * 3;
      ctx.fillStyle = '#fdfbf3';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.quadraticCurveTo(x + 12 + lean, h * 0.6, x + lean, h);
      ctx.quadraticCurveTo(x - 8 + lean, h * 0.5, x + 8, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
    ctx.strokeStyle = tone;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-56, -2);
    ctx.quadraticCurveTo(0, -22, 56, -2);
    ctx.stroke();
  },

  /** The Tide Mill: a squat mill with a turning wheel on its side. */
  tidemill(ctx, tone, time) {
    shadow(ctx, 0, 4, 56, 13);
    ctx.fillStyle = '#fdfbf3';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.lineTo(-22, -74);
    ctx.lineTo(22, -74);
    ctx.lineTo(26, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(-34, -74);
    ctx.lineTo(0, -104);
    ctx.lineTo(34, -74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // the wheel turns with the tide clock
    const turn = time * 0.9;
    ctx.save();
    ctx.translate(34, -26);
    ctx.fillStyle = '#e8f5f2';
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i += 1) {
      const a = turn + (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * 22, Math.sin(a) * 22);
      ctx.stroke();
    }
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#e8f5f2';
    ctx.beginPath();
    ctx.ellipse(34, 0, 34, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  },

  /** The Echo Wells: three stone rings and a bucket on a rope. */
  wells(ctx, tone, time) {
    shadow(ctx, 0, 6, 58, 13);
    const rings = [[-38, -10, 22], [4, -8, 26], [42, -10, 20]];
    for (const [x, y, r] of rings) {
      ctx.fillStyle = '#fdfbf3';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = tone;
      ctx.beginPath();
      ctx.ellipse(x, y + 2, r - 6, (r - 6) * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#c98b3a';
    ctx.beginPath();
    ctx.roundRect(-10, -98, 28, 24, 4);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, -98);
    ctx.quadraticCurveTo(4, -120, 16, -98);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, -74);
    ctx.lineTo(4, -34);
    ctx.stroke();
    // the echo rings that rise from the middle well
    const t = (time * 0.6) % 1;
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(4, -30 - t * 26, 12 + t * 22, 5 + t * 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  },

  /** The Warm Spring: a steaming pool with a stone lip. */
  spring(ctx, tone, time) {
    shadow(ctx, 0, 6, 60, 14);
    ctx.fillStyle = '#d8d2c8';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -6, 60, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.ellipse(0, -8, 46, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fdfbf3';
    ctx.beginPath();
    ctx.ellipse(-12, -10, 16, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 4; i += 1) {
      const x = -30 + i * 20;
      const lift = ((time * 26 + i * 17) % 70);
      ctx.globalAlpha = 0.75 - lift / 110;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, -22 - lift);
      ctx.quadraticCurveTo(x + 10, -36 - lift, x - 4, -50 - lift);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  },

  /** The Ember Bellows: a stone wedge that breathes, with a copper pipe. */
  bellows(ctx, tone, time) {
    shadow(ctx, 0, 4, 56, 13);
    const breath = Math.sin(time * 1.6) * 6;
    ctx.fillStyle = '#6b4a3a';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-52, 0);
    ctx.lineTo(-44, -46);
    ctx.lineTo(30 + breath, -34);
    ctx.lineTo(36 + breath, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e0a239';
    ctx.beginPath();
    ctx.moveTo(-44, -46);
    ctx.lineTo(30 + breath, -34);
    ctx.lineTo(30 + breath, -14);
    ctx.lineTo(-44, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.roundRect(-16, -66, 32, 20, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.roundRect(34 + breath, -28, 30, 10, 4);
    ctx.fill();
    ctx.stroke();
    // the puff from the nozzle
    for (let i = 0; i < 3; i += 1) {
      const d = ((time * 30 + i * 14) % 42);
      ctx.globalAlpha = 0.7 - d / 60;
      ctx.fillStyle = '#ffd27a';
      ctx.beginPath();
      ctx.arc(70 + breath + d, -24 - d * 0.4, 4 + d * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  },

  /** The Icehouse: a blue dome with a lit door and hanging icicles. */
  icehouse(ctx, tone, time) {
    shadow(ctx, 0, 4, 56, 13);
    ctx.fillStyle = '#e8f1fa';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-52, 0);
    ctx.quadraticCurveTo(-52, -70, 0, -80);
    ctx.quadraticCurveTo(52, -70, 52, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.moveTo(-52, 0);
    ctx.quadraticCurveTo(-52, -70, 0, -80);
    ctx.quadraticCurveTo(52, -70, 52, 0);
    ctx.closePath();
    ctx.globalAlpha = 0.35;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#2b3a4d';
    ctx.beginPath();
    ctx.roundRect(-16, -40, 32, 40, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe07a';
    ctx.beginPath();
    ctx.arc(0, -20, 7 + Math.sin(time * 2) * 1.5, 0, Math.PI * 2);
    ctx.fill();
    // icicles along the eave
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 7; i += 1) {
      const x = -42 + i * 14;
      const len = 10 + ((i * 7) % 12);
      ctx.beginPath();
      ctx.moveTo(x - 4, -50);
      ctx.lineTo(x, -50 - len);
      ctx.lineTo(x + 4, -50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  },
};

/** Draw one of the extra landmark icons; returns false when the kind is unknown. */
export function drawExtraIcon(ctx, kind, tone, time) {
  const draw = ICONS[kind];
  if (!draw) return false;
  draw(ctx, tone, time);
  return true;
}

export const EXTRA_ICON_KINDS = Object.keys(ICONS);
