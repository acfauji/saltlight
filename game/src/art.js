// Terrain painting: the eight islands, their textures, the tidal channels,
// and the twenty-seven named routes. Everything is drawn from code with the
// seeded random generator, so a fresh load paints the same Saltmere.

import { WORLD, COLUMNS, ROWS, CHANNELS, PALETTE, FONT, overlapsHud } from './config.js';
import { REGIONS } from './regions.js';
import { createRandom } from './random.js';
import { ROUTES } from './routes.js';

function hashText(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

/** One island's ground texture, chosen by its terrain name. */
function paintTerrainTexture(ctx, region, x, y, w, h) {
  const random = createRandom(hashText(region.id));
  const p = region.palette;
  ctx.save();
  roundRect(ctx, x, y, w, h, 78);
  ctx.clip();

  const terrain = region.terrain;
  if (terrain === 'quay') {
    for (let i = 0; i < 420; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      ctx.fillStyle = random() > 0.5 ? p.detail : p.accent;
      ctx.globalAlpha = 0.16 + random() * 0.12;
      ctx.beginPath();
      ctx.arc(px, py, 3 + random() * 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 4;
    for (let i = 0; i < 6; i += 1) {
      const px = x + 120 + random() * (w - 240);
      const py = y + 120 + random() * (h - 240);
      ctx.strokeRect(px, py, 120 + random() * 160, 80 + random() * 120);
    }
  } else if (terrain === 'salt') {
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = p.detail;
    ctx.lineWidth = 3;
    for (let i = 0; i < 26; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      const ww = 90 + random() * 180;
      const hh = 70 + random() * 140;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + ww, py + random() * 20 - 10);
      ctx.lineTo(px + ww + random() * 30 - 15, py + hh);
      ctx.lineTo(px + random() * 20 - 10, py + hh + random() * 20 - 10);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 200; i += 1) {
      ctx.fillRect(x + random() * w, y + random() * h, 3, 3);
    }
  } else if (terrain === 'dune') {
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = p.detail;
    ctx.lineWidth = 6;
    for (let i = 0; i < 70; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      const len = 90 + random() * 160;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(px + len / 2, py - 26 - random() * 20, px + len, py);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = p.accent;
    for (let i = 0; i < 40; i += 1) {
      ctx.beginPath();
      ctx.ellipse(x + random() * w, y + random() * h, 60 + random() * 80, 18 + random() * 20, random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (terrain === 'mangrove') {
    ctx.globalAlpha = 0.26;
    for (let i = 0; i < 44; i += 1) {
      const px = x + 60 + random() * (w - 120);
      const py = y + 60 + random() * (h - 120);
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.ellipse(px, py, 50 + random() * 90, 30 + random() * 50, random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = p.ground2;
    for (let i = 0; i < 90; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      ctx.beginPath();
      ctx.arc(px, py, 6 + random() * 12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (terrain === 'basalt') {
    ctx.globalAlpha = 0.45;
    ctx.strokeStyle = p.detail;
    ctx.lineWidth = 4;
    const size = 70;
    for (let gy = y; gy < y + h; gy += size * 0.86) {
      for (let gx = x; gx < x + w; gx += size * 1.5) {
        const ox = (Math.round(gy / (size * 0.86)) % 2) * size * 0.75;
        const cx0 = gx + ox;
        ctx.beginPath();
        for (let k = 0; k < 6; k += 1) {
          const a = (Math.PI / 3) * k + Math.PI / 6;
          const px = cx0 + Math.cos(a) * size * 0.48;
          const py = gy + Math.sin(a) * size * 0.48;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (terrain === 'coral') {
    ctx.globalAlpha = 0.5;
    for (let i = 0; i < 150; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      ctx.fillStyle = random() > 0.4 ? p.accent : '#f7e6d8';
      ctx.beginPath();
      ctx.arc(px, py, 5 + random() * 13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.4;
    ctx.strokeStyle = p.detail;
    ctx.lineWidth = 4;
    for (let i = 0; i < 40; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + random() * 70 - 35, py - 30 - random() * 40);
      ctx.moveTo(px, py);
      ctx.lineTo(px + random() * 70 - 35, py - 20 - random() * 30);
      ctx.stroke();
    }
  } else if (terrain === 'ember') {
    ctx.globalAlpha = 0.4;
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 4;
    for (let i = 0; i < 34; i += 1) {
      let px = x + random() * w;
      let py = y + random() * h;
      ctx.beginPath();
      ctx.moveTo(px, py);
      for (let k = 0; k < 4; k += 1) {
        px += random() * 130 - 65;
        py += random() * 130 - 65;
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 26; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      ctx.fillStyle = '#f6d9a8';
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(px, py, 12 + random() * 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = p.accent;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  } else {
    // frost
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    for (let i = 0; i < 46; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      const a = random() * Math.PI;
      const len = 30 + random() * 80;
      ctx.beginPath();
      ctx.moveTo(px - Math.cos(a) * len, py - Math.sin(a) * len);
      ctx.lineTo(px + Math.cos(a) * len, py + Math.sin(a) * len);
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(a + 1.1) * len * 0.5, py + Math.sin(a + 1.1) * len * 0.5);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = p.detail;
    for (let i = 0; i < 70; i += 1) {
      const px = x + random() * w;
      const py = y + random() * h;
      ctx.beginPath();
      ctx.ellipse(px, py, 30 + random() * 50, 12 + random() * 16, random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

/** Paint the static world once: sea, eight islands, their textures and names. */
export function createTerrainLayer() {
  const canvas = document.createElement('canvas');
  canvas.width = WORLD.width;
  canvas.height = WORLD.height;
  const ctx = canvas.getContext('2d');

  // The open sea: a bright tidal teal with soft bands.
  const sea = ctx.createLinearGradient(0, 0, WORLD.width, WORLD.height);
  sea.addColorStop(0, '#57bcc9');
  sea.addColorStop(0.5, '#48b0bf');
  sea.addColorStop(1, '#3ea3b4');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);
  const random = createRandom(7);
  ctx.globalAlpha = 0.12;
  ctx.strokeStyle = '#eefaf6';
  ctx.lineWidth = 5;
  for (let i = 0; i < 260; i += 1) {
    const px = random() * WORLD.width;
    const py = random() * WORLD.height;
    const len = 60 + random() * 160;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + len / 2, py - 10, px + len, py);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  for (const region of REGIONS) {
    const column = COLUMNS[region.col];
    const row = ROWS[region.row];
    const x = column.x;
    const y = row.y;
    const w = column.w;
    const h = row.h;
    const p = region.palette;

    // Soft shadow under the island and a foam ring around it.
    ctx.save();
    ctx.shadowColor = 'rgba(20, 60, 70, 0.35)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = p.ground;
    roundRect(ctx, x, y, w, h, 78);
    ctx.fill();
    ctx.restore();

    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, p.ground);
    grad.addColorStop(1, p.ground2);
    ctx.fillStyle = grad;
    roundRect(ctx, x, y, w, h, 78);
    ctx.fill();

    paintTerrainTexture(ctx, region, x, y, w, h);

    ctx.strokeStyle = p.accent;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 8;
    roundRect(ctx, x + 22, y + 22, w - 44, h - 44, 62);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // The region's name, painted on the ground in wide letters.
    ctx.save();
    ctx.fillStyle = 'rgba(30, 38, 52, 0.20)';
    ctx.font = `700 58px ${FONT.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(region.name.toUpperCase(), x + w / 2, y + h - 250);
    ctx.restore();
  }

  // The route network, painted over the islands and the channels.
  for (const route of ROUTES) {
    const pts = route.points;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = PALETTE.routeEdge;
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.route;
    ctx.lineWidth = 13;
    ctx.stroke();
    ctx.setLineDash([22, 22]);
    ctx.strokeStyle = 'rgba(185, 122, 30, 0.75)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.setLineDash([]);
    // Signpost at each end and a name plate at the midpoint.
    for (const [px, py] of [pts[0], pts[pts.length - 1]]) {
      ctx.fillStyle = '#f7f1df';
      ctx.strokeStyle = '#7a5a2c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px, py, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7a5a2c';
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return canvas;
}

/** Paint the route-name plates (kept separate so they can be skipped on the
 *  map, which prints its own labels). */
export function drawRouteNames(ctx, view) {
  ctx.save();
  ctx.font = `italic 700 21px ${FONT.display}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const route of ROUTES) {
    const mid = route.points[Math.floor(route.points.length / 2)];
    const x = mid[0];
    const y = mid[1];
    if (x < view.x + 95 || x > view.x + view.w - 95 || y < view.y - 60 || y > view.y + view.h + 60) continue;
    const label = route.name;
    const width = ctx.measureText(label).width + 24;
    // Never draw a route name under a HUD card or half off the frame.
    const screenX = x - view.x;
    const screenY = y - view.y;
    if (overlapsHud(screenX - width / 2, screenY - 34, width, 26)) continue;
    ctx.fillStyle = 'rgba(30, 38, 52, 0.86)';
    roundRect(ctx, x - width / 2, y - 34, width, 26, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(224, 162, 57, 0.85)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#f7f1df';
    ctx.fillText(label, x, y - 20);
  }
  ctx.restore();
}

/** The tidal channel overlay: wet salt at low water, deep water at high. */
export function drawTideOverlay(ctx, view, level, time) {
  const half = CHANNELS.halfWidth;
  const bands = [];
  for (const cx of CHANNELS.verticals) bands.push({ x: cx - half, y: 0, w: half * 2, h: WORLD.height });
  for (const cy of CHANNELS.horizontals) bands.push({ x: 0, y: cy - half, w: WORLD.width, h: half * 2 });

  ctx.save();
  for (const band of bands) {
    if (band.x + band.w < view.x || band.x > view.x + view.w || band.y + band.h < view.y || band.y > view.y + view.h) continue;
    // Wet salt always shows at the bottom of the channel.
    ctx.fillStyle = PALETTE.wetSalt;
    ctx.fillRect(band.x, band.y, band.w, band.h);

    // Water creeps in from both edges as the tide rises.
    const fill = Math.max(0, Math.min(1, level));
    const horizontal = band.w > band.h;
    if (horizontal) {
      const edge = (band.h / 2) * fill;
      ctx.fillStyle = 'rgba(90, 190, 205, 0.86)';
      ctx.fillRect(band.x, band.y, band.w, edge);
      ctx.fillRect(band.x, band.y + band.h - edge, band.w, edge);
    } else {
      const edge = (band.w / 2) * fill;
      ctx.fillStyle = 'rgba(90, 190, 205, 0.86)';
      ctx.fillRect(band.x, band.y, edge, band.h);
      ctx.fillRect(band.x + band.w - edge, band.y, edge, band.h);
    }

    // Ripples: pale dashes that drift with time.
    ctx.strokeStyle = 'rgba(238, 250, 246, 0.7)';
    ctx.lineWidth = 3;
    const drift = (time * 40) % 220;
    const count = horizontal ? 70 : 26;
    for (let i = 0; i < count; i += 1) {
      const tx = band.x + ((i * 211 + drift) % band.w);
      const ty = band.y + ((i * 97) % band.h);
      const len = 26 + (i % 5) * 9;
      ctx.beginPath();
      if (horizontal) {
        ctx.moveTo(tx, ty);
        ctx.lineTo(Math.min(band.x + band.w, tx + len), ty);
      } else {
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx, Math.min(band.y + band.h, ty + len));
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** A grazing salt crust where the water is out: little white dashes. */
export function drawCausewayMarks(ctx, view, level) {
  if (level >= 0.4) return;
  ctx.save();
  ctx.globalAlpha = 0.8;
  ctx.fillStyle = '#ffffff';
  const half = CHANNELS.halfWidth;
  const spots = [];
  for (const cx of CHANNELS.verticals) {
    for (let y = 180; y < WORLD.height; y += 260) spots.push([cx, y]);
  }
  for (const cy of CHANNELS.horizontals) {
    for (let x = 180; x < WORLD.width; x += 260) spots.push([x, cy]);
  }
  for (const [x, y] of spots) {
    if (x < view.x || x > view.x + view.w || y < view.y || y > view.y + view.h) continue;
    ctx.fillRect(x - 34, y - 3, 68, 6);
    ctx.fillRect(x - 3, y - 34, 6, 68);
  }
  ctx.restore();
  void half;
}
