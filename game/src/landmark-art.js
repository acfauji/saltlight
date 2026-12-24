// Everything that stands on the ground: the sixteen core landmark icons (the
// eight more live in landmark-icons.js), the twelve vehicle stations, the four
// vehicles and the traveller. Every shape is drawn from code; no image file is
// ever loaded.

import { FONT, PALETTE } from './config.js';
import { kindOf } from './vehicles.js';
import { drawExtraIcon } from './landmark-icons.js';

function plate(ctx, x, y, text, size, color, bg) {
  ctx.save();
  ctx.font = `700 ${size}px ${FONT.body}`;
  const width = ctx.measureText(text).width + size * 0.9;
  ctx.fillStyle = bg || 'rgba(30, 38, 52, 0.9)';
  ctx.strokeStyle = 'rgba(224, 162, 57, 0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x - width / 2, y - size * 0.72, width, size * 1.44, size * 0.4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color || '#f7f1df';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  ctx.restore();
}

function shadow(ctx, x, y, rx, ry) {
  ctx.save();
  ctx.fillStyle = PALETTE.shadow;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** One landmark's icon, drawn standing on (x, y). */
export function drawIcon(ctx, kind, tone, time) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  switch (kind) {
    case 'lighthouse': {
      ctx.fillStyle = '#fdfbf3';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.lineTo(-16, -86);
      ctx.lineTo(16, -86);
      ctx.lineTo(26, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = tone;
      for (const [y, h] of [[-20, 16], [-56, 16]]) {
        ctx.fillRect(-24 + (-y) * 0.11, y - h, 48 - (-y) * 0.22, h);
      }
      ctx.fillStyle = '#f7d774';
      ctx.fillRect(-20, -112, 40, 26);
      ctx.strokeRect(-20, -112, 40, 26);
      ctx.fillStyle = '#c6542c';
      ctx.beginPath();
      ctx.moveTo(-26, -112);
      ctx.lineTo(0, -136);
      ctx.lineTo(26, -112);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // the swinging beam
      const swing = Math.sin(time * 0.9) * 0.5;
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#ffe99a';
      ctx.beginPath();
      ctx.moveTo(0, -100);
      ctx.lineTo(Math.cos(swing - 0.28) * 190, -100 + Math.sin(swing - 0.28) * 190);
      ctx.lineTo(Math.cos(swing + 0.28) * 190, -100 + Math.sin(swing + 0.28) * 190);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      break;
    }
    case 'posttower': {
      ctx.fillStyle = '#b97a45';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.fillRect(-12, -112, 24, 112);
      ctx.strokeRect(-12, -112, 24, 112);
      ctx.fillStyle = '#fdfbf3';
      ctx.fillRect(-44, -150, 88, 46);
      ctx.strokeRect(-44, -150, 88, 46);
      ctx.fillStyle = tone;
      ctx.beginPath();
      ctx.moveTo(-56, -150);
      ctx.lineTo(0, -184);
      ctx.lineTo(56, -150);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f2c14e';
      ctx.fillRect(-24, -134, 48, 14);
      ctx.strokeRect(-24, -134, 48, 14);
      // letters on the wind
      ctx.fillStyle = '#fdfbf3';
      for (let i = 0; i < 3; i += 1) {
        const lx = 34 + i * 22 + Math.sin(time * 1.3 + i) * 5;
        const ly = -168 - i * 18 + Math.cos(time * 1.1 + i) * 4;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(-0.2 + i * 0.2);
        ctx.fillRect(-10, -7, 20, 14);
        ctx.strokeRect(-10, -7, 20, 14);
        ctx.restore();
      }
      break;
    }
    case 'bell': {
      ctx.fillStyle = '#c9a24a';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-52, 0);
      ctx.quadraticCurveTo(-44, -96, 0, -104);
      ctx.quadraticCurveTo(44, -96, 52, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#a8822f';
      ctx.fillRect(-58, -6, 116, 14);
      ctx.strokeRect(-58, -6, 116, 14);
      ctx.fillStyle = '#7a5a2c';
      ctx.beginPath();
      ctx.arc(0, 12, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 3;
      for (let i = 1; i <= 3; i += 1) {
        ctx.beginPath();
        ctx.arc(0, 4, 18 + i * 20, Math.PI * 0.15, Math.PI * 0.85);
        ctx.stroke();
      }
      break;
    }
    case 'mirrors': {
      for (let i = 0; i < 4; i += 1) {
        const x = -70 + i * 46;
        const h = 44 + (i % 2) * 24;
        ctx.fillStyle = '#bfe3e0';
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(x, -h, 38, h, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(x + 14, -h * 0.62, 8, 4, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = tone;
        ctx.beginPath();
        ctx.arc(x + 26, -h * 0.3, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'arch': {
      ctx.fillStyle = '#fdf8ea';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-66, 0);
      ctx.lineTo(-58, -110);
      ctx.quadraticCurveTo(0, -176, 58, -110);
      ctx.lineTo(66, 0);
      ctx.lineTo(32, 0);
      ctx.lineTo(28, -104);
      ctx.quadraticCurveTo(0, -140, -28, -104);
      ctx.lineTo(-32, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#d8c9a3';
      ctx.lineWidth = 3;
      for (let i = -2; i <= 2; i += 1) {
        ctx.beginPath();
        ctx.moveTo(i * 14, -158 + Math.abs(i) * 12);
        ctx.lineTo(i * 14, -130 + Math.abs(i) * 8);
        ctx.stroke();
      }
      break;
    }
    case 'harps': {
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 4;
      ctx.fillStyle = '#d9a35a';
      for (let i = 0; i < 4; i += 1) {
        const x = -75 + i * 50;
        const h = 84 + (i % 2) * 30;
        ctx.fillRect(x - 5, -h, 10, h);
        ctx.strokeRect(x - 5, -h, 10, h);
        ctx.strokeStyle = '#fff8e7';
        ctx.lineWidth = 2;
        for (let s = 1; s <= 3; s += 1) {
          ctx.beginPath();
          ctx.moveTo(x + 5, -h + 8);
          ctx.lineTo(x + 5 + 16, -h + 8 + s * 18);
          ctx.stroke();
        }
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 4;
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i += 1) {
        const y = -150 + i * 26;
        ctx.beginPath();
        ctx.moveTo(-100, y);
        ctx.quadraticCurveTo(-40, y - 12, 20, y + 4);
        ctx.stroke();
      }
      break;
    }
    case 'roots': {
      ctx.fillStyle = '#6b4a2c';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-64, 0);
      ctx.quadraticCurveTo(-70, -90, -24, -128);
      ctx.quadraticCurveTo(0, -146, 24, -128);
      ctx.quadraticCurveTo(70, -90, 64, 0);
      ctx.lineTo(26, 0);
      ctx.quadraticCurveTo(34, -74, 0, -90);
      ctx.quadraticCurveTo(-34, -74, -26, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#4c8a52';
      for (const [x, y, r] of [[-50, -134, 26], [10, -160, 30], [56, -130, 24], [-20, -108, 18]]) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255, 240, 170, 0.55)';
      ctx.beginPath();
      ctx.ellipse(0, -46, 16, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'firefly': {
      ctx.fillStyle = '#8a6a44';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.fillRect(-6, -118, 12, 118);
      ctx.strokeRect(-6, -118, 12, 118);
      ctx.fillStyle = '#ffe07a';
      ctx.beginPath();
      ctx.arc(0, -132, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 12; i += 1) {
        const a = time * 0.7 + i * 0.52;
        const r = 34 + (i % 3) * 16;
        ctx.fillStyle = 'rgba(255, 236, 130, 0.95)';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r, -112 + Math.sin(a * 1.3) * 46, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'stairs': {
      for (let i = 0; i < 5; i += 1) {
        ctx.fillStyle = i % 2 ? '#8d89a6' : '#a8a4bd';
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 3;
        const w = 112 - i * 14;
        const x = -w / 2 + i * 12;
        const y = -18 - i * 24;
        ctx.fillRect(x, y, w, 24);
        ctx.strokeRect(x, y, w, 24);
      }
      ctx.strokeStyle = '#f2d680';
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.arc(-30 + i * 30, -150, 14 + i * 4, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      }
      break;
    }
    case 'crown': {
      const pillars = [[-58, 76], [-28, 112], [4, 140], [36, 100], [64, 70]];
      for (const [x, h] of pillars) {
        ctx.fillStyle = '#7a7596';
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 15, 0);
        ctx.lineTo(x - 15, -h);
        ctx.lineTo(x, -h - 14);
        ctx.lineTo(x + 15, -h);
        ctx.lineTo(x + 15, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillRect(x - 15, -h, 8, h);
      }
      ctx.fillStyle = '#f2c14e';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-32, -156);
      ctx.lineTo(-26, -180);
      ctx.lineTo(-8, -166);
      ctx.lineTo(4, -188);
      ctx.lineTo(16, -166);
      ctx.lineTo(34, -180);
      ctx.lineTo(38, -156);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'coralgate': {
      ctx.strokeStyle = '#c94f49';
      ctx.lineCap = 'round';
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(-62, 0);
      ctx.quadraticCurveTo(-70, -100, -18, -138);
      ctx.quadraticCurveTo(0, -150, 18, -138);
      ctx.quadraticCurveTo(70, -100, 62, 0);
      ctx.stroke();
      ctx.strokeStyle = '#f39a90';
      ctx.lineWidth = 8;
      for (const [x, y] of [[-58, -60], [58, -60], [-40, -120], [40, -120]]) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (x < 0 ? -26 : 26), y - 30);
        ctx.stroke();
      }
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      break;
    }
    case 'clock': {
      ctx.fillStyle = '#fdf6e7';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -62, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = tone;
      ctx.lineWidth = 5;
      for (let i = 0; i < 12; i += 1) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 48, -62 + Math.sin(a) * 48);
        ctx.lineTo(Math.cos(a) * 54, -62 + Math.sin(a) * 54);
        ctx.stroke();
      }
      const hour = Math.sin(time * 0.2) * 0.2 + 2.4;
      const minute = time * 0.5;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, -62);
      ctx.lineTo(Math.cos(hour) * 28, -62 + Math.sin(hour) * 28);
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -62);
      ctx.lineTo(Math.cos(minute) * 42, -62 + Math.sin(minute) * 42);
      ctx.stroke();
      ctx.fillStyle = 'rgba(90, 190, 205, 0.5)';
      ctx.beginPath();
      ctx.ellipse(0, 3, 74, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'kiln': {
      ctx.fillStyle = '#c96a45';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-66, 0);
      ctx.quadraticCurveTo(-66, -112, 0, -122);
      ctx.quadraticCurveTo(66, -112, 66, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2e1f18';
      ctx.beginPath();
      ctx.ellipse(0, -30, 26, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffb347';
      ctx.beginPath();
      ctx.ellipse(0, -20, 16, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f7e0b8';
      for (let i = 0; i < 3; i += 1) {
        const bx = -44 + i * 22;
        ctx.beginPath();
        ctx.arc(bx, -146 - i * 8 + Math.sin(time + i) * 4, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#7a3a22';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-66, -50);
      ctx.lineTo(66, -50);
      ctx.stroke();
      break;
    }
    case 'steamtree': {
      ctx.fillStyle = '#7a4a30';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.fillRect(-8, -90, 16, 90);
      ctx.strokeRect(-8, -90, 16, 90);
      ctx.fillStyle = '#d97b4a';
      ctx.beginPath();
      ctx.arc(0, -110, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 244, 228, 0.92)';
      for (let i = 0; i < 4; i += 1) {
        const a = time * 0.5 + i * 1.4;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 44, -160 + Math.sin(a * 1.2) * 16, 12 + (i % 2) * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'lanternpost': {
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 5;
      ctx.fillStyle = '#6f7f96';
      ctx.fillRect(-7, -190, 14, 190);
      ctx.strokeRect(-7, -190, 14, 190);
      ctx.fillStyle = '#eaf6ff';
      ctx.beginPath();
      ctx.roundRect(-32, -246, 64, 66, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bfe4ff';
      ctx.beginPath();
      ctx.arc(0, -213, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#d8f0ff';
      ctx.beginPath();
      ctx.arc(0, -213, 70 + Math.sin(time * 1.4) * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      break;
    }
    case 'spire': {
      ctx.fillStyle = '#8fb8dc';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-44, 0);
      ctx.lineTo(-16, -150);
      ctx.lineTo(2, -196);
      ctx.lineTo(22, -132);
      ctx.lineTo(46, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.beginPath();
      ctx.moveTo(-16, -150);
      ctx.lineTo(2, -196);
      ctx.lineTo(8, -130);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i += 1) {
        const a = time * 0.8 + i * 2.1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 50, -110 + Math.sin(a) * 30);
        ctx.lineTo(Math.cos(a) * 50 + 10, -110 + Math.sin(a) * 30 - 10);
        ctx.stroke();
      }
      break;
    }
    default:
      drawExtraIcon(ctx, kind, tone, time);
      break;
  }
  ctx.restore();
}

/** Draw one landmark with its discovery ring, icon and name plate. */
export function drawLandmark(ctx, landmark, options) {
  const { discovered, near, time } = options;
  const { x, y } = landmark;
  shadow(ctx, x, y + 4, 62, 16);

  ctx.save();
  ctx.translate(x, y);
  drawIcon(ctx, landmark.icon, landmark.tone, time);
  ctx.restore();

  // Discovery ring on the ground: gold and solid once found, pale dashed after.
  ctx.save();
  ctx.lineWidth = near ? 5 : 3;
  ctx.strokeStyle = discovered ? '#e0a239' : 'rgba(247, 241, 223, 0.8)';
  ctx.setLineDash(discovered ? [] : [10, 8]);
  ctx.beginPath();
  ctx.ellipse(x, y + 4, 76, 22, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Name plate under the feet.
  const label = discovered ? landmark.name : `${landmark.name} — ?`;
  plate(ctx, x, y + 54, label, 21, discovered ? '#f7f1df' : '#c3cddd');

  if (discovered) {
    ctx.save();
    // Measure the plate with the same bold 21px face the plate itself uses,
    // so the discovery dot sits just outside its left edge, never on the text.
    ctx.font = `700 21px ${FONT.body}`;
    const plateWidth = ctx.measureText(label).width + 21 * 0.9;
    ctx.fillStyle = '#e0a239';
    ctx.beginPath();
    ctx.arc(x - plateWidth / 2 - 12, y + 54, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/** Draw a vehicle (parked at a station or under the traveller). */
export function drawVehicle(ctx, kindId, x, y, options) {
  const { time = 0, riding = false, facing = 0 } = options || {};
  const kind = kindOf(kindId);
  ctx.save();
  ctx.translate(x, y);
  if (!riding) {
    ctx.rotate(0);
    shadow(ctx, 0, 6, 46, 12);
  }
  if (kindId === 'skiff') {
    ctx.fillStyle = kind.color;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-44, 0);
    ctx.quadraticCurveTo(-30, 26, 0, 26);
    ctx.quadraticCurveTo(30, 26, 44, 0);
    ctx.quadraticCurveTo(30, 12, 0, 12);
    ctx.quadraticCurveTo(-30, 12, -44, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.lineTo(0, -46);
    ctx.stroke();
    ctx.fillStyle = kind.accent;
    ctx.beginPath();
    ctx.moveTo(0, -46);
    ctx.lineTo(34, -26);
    ctx.lineTo(0, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(-34, 6, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (kindId === 'glider') {
    ctx.fillStyle = kind.color;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-46, 4);
    ctx.lineTo(34, 4);
    ctx.lineTo(48, -4);
    ctx.lineTo(34, 16);
    ctx.lineTo(-46, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = kind.accent;
    ctx.beginPath();
    ctx.moveTo(-14, 4);
    ctx.lineTo(6, -44);
    ctx.lineTo(26, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8a5a3a';
    ctx.beginPath();
    ctx.arc(-24, 20, 8, 0, Math.PI * 2);
    ctx.arc(20, 20, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (kindId === 'kite') {
    ctx.fillStyle = kind.color;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-42, 2);
    ctx.lineTo(30, 2);
    ctx.lineTo(44, -6);
    ctx.lineTo(30, 14);
    ctx.lineTo(-42, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // the kite sail on its mast
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-4, 4);
    ctx.lineTo(-4, -54);
    ctx.stroke();
    ctx.fillStyle = kind.accent;
    ctx.beginPath();
    ctx.moveTo(-4, -58);
    ctx.lineTo(42, -30);
    ctx.lineTo(-4, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = kind.color;
    ctx.beginPath();
    ctx.moveTo(-4, -58);
    ctx.lineTo(-34, -36);
    ctx.lineTo(-4, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(-32, 8, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = kind.color;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-38, -22, 76, 34, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = kind.accent;
    ctx.beginPath();
    ctx.roundRect(-28, -36, 34, 16, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4a3728';
    for (const wx of [-24, 24]) {
      ctx.beginPath();
      ctx.arc(wx, 16, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30, -18);
    ctx.lineTo(30, -66);
    ctx.stroke();
    ctx.fillStyle = '#ffe07a';
    ctx.beginPath();
    ctx.arc(30, -76, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 0.25 + Math.sin(time * 2) * 0.05;
    ctx.fillStyle = '#ffe07a';
    ctx.beginPath();
    ctx.arc(30, -76, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

/** Draw a parked station with its vehicle and a boarding sign. */
export function drawStation(ctx, station, options) {
  const { near, occupied, time } = options;
  if (!occupied) {
    drawVehicle(ctx, station.kind, station.x, station.y, { time, riding: false });
    const kind = kindOf(station.kind);
    const label = near ? `[E] BOARD ${kind.name.toUpperCase()}` : kind.name;
    plate(ctx, station.x, station.y - 84, label, near ? 19 : 16,
      near ? '#1e2634' : '#f7f1df', near ? '#ffe9a8' : 'rgba(30, 38, 52, 0.9)');
  }
}

/** Draw the traveller: a small figure in a salt cloak with a lantern, walking
 *  on foot or sitting in the vehicle. Facing sets the lean and the lantern side. */
export function drawTraveller(ctx, player, vehicleKind, time) {
  const { x, y, facing, moving, step } = player;
  const bob = moving ? Math.abs(Math.sin(step)) * 4 : Math.sin(time * 2) * 1.2;
  ctx.save();
  ctx.translate(x, y);

  if (!vehicleKind) shadow(ctx, 0, 16, 24, 8);
  else shadow(ctx, 0, 14, 40, 10);

  const side = Math.cos(facing) >= 0 ? 1 : -1;
  const stride = moving ? Math.sin(step) * 9 : 0;

  // legs
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, 4);
  ctx.lineTo(-5 + stride, 16);
  ctx.moveTo(5, 4);
  ctx.lineTo(5 - stride, 16);
  ctx.stroke();

  // salt cloak
  ctx.fillStyle = '#2f8f9d';
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-16, 6 - bob * 0.3);
  ctx.quadraticCurveTo(-18, -24 - bob, 0, -30 - bob);
  ctx.quadraticCurveTo(18, -24 - bob, 16, 6 - bob * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // head
  ctx.fillStyle = '#f2d4ae';
  ctx.beginPath();
  ctx.arc(0, -38 - bob, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // hat brim
  ctx.fillStyle = '#f7f1df';
  ctx.beginPath();
  ctx.ellipse(0, -48 - bob, 19, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // lantern in hand
  const lx = side * 22;
  const ly = -16 - bob + Math.sin(time * 3) * 2;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(side * 14, -12 - bob);
  ctx.lineTo(lx, ly);
  ctx.stroke();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#ffe07a';
  ctx.beginPath();
  ctx.arc(lx, ly, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#ffe07a';
  ctx.beginPath();
  ctx.arc(lx, ly, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.stroke();

  // a small facing tick on the ground
  ctx.fillStyle = '#e0a239';
  ctx.beginPath();
  ctx.arc(Math.cos(facing) * 24, Math.sin(facing) * 24 + 10, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export { plate };
