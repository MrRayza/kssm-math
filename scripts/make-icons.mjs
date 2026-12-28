// Dependency-free PNG icon generator for Android PWA / Capacitor (Matematik KSSM).
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0;
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

const NAVY = [15, 61, 62];
const RED = [200, 16, 46];
const GOLD = [242, 183, 5];
const WHITE = [255, 255, 255];

function render(size, { transparent = false, safeZone = false } = {}) {
  const buf = Buffer.alloc(size * size * 4);
  const set = (x, y, [r, g, b, a = 255]) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    if (!transparent && a === 255) { buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = 255; return; }
    if (transparent) {
      if (a === 255) { buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = 255; }
      else {
        const blend = (c, bg) => Math.round(c * (a / 255) + bg * (1 - a / 255));
        buf[i] = blend(r, buf[i]); buf[i + 1] = blend(g, buf[i + 1]); buf[i + 2] = blend(b, buf[i + 2]);
        buf[i + 3] = Math.min(255, buf[i + 3] + a);
      }
    } else {
      const blend = (c, bg) => Math.round(c * (a / 255) + bg * (1 - a / 255));
      buf[i] = blend(r, buf[i]); buf[i + 1] = blend(g, buf[i + 1]); buf[i + 2] = blend(b, buf[i + 2]);
    }
  };
  const rect = (x0, y0, w, h, color) => {
    for (let y = Math.round(y0); y < Math.round(y0 + h); y++) {
      for (let x = Math.round(x0); x < Math.round(x0 + w); x++) set(x, y, color);
    }
  };
  const seg = (x1, y1, x2, y2, stroke, color) => {
    const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 2);
    for (let i = 0; i <= steps; i++) {
      const px = x1 + ((x2 - x1) * i) / steps;
      const py = y1 + ((y2 - y1) * i) / steps;
      for (let dy = -stroke / 2; dy <= stroke / 2; dy += 0.5) {
        for (let dx = -stroke / 2; dx <= stroke / 2; dx += 0.5) {
          set(Math.round(px + dx), Math.round(py + dy), color);
        }
      }
    }
  };

  if (!transparent) {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) set(x, y, y >= size * 0.75 ? RED : NAVY);
  }

  // White "M" (textbook)
  const mx = size * (safeZone ? 0.24 : 0.16);
  const my = size * (safeZone ? 0.34 : 0.24);
  const mw = size * (safeZone ? 0.26 : 0.34);
  const mh = size * (safeZone ? 0.30 : 0.40);
  const t = Math.max(3, Math.round(size * (safeZone ? 0.042 : 0.055)));
  rect(mx, my, t, mh, WHITE);
  rect(mx + mw - t, my, t, mh, WHITE);
  seg(mx + t / 2, my + t / 2, mx + mw / 2, my + mh * 0.62, t, WHITE);
  seg(mx + mw / 2, my + mh * 0.62, mx + mw - t / 2, my + t / 2, t, WHITE);

  // Gold badge with a right-angle triangle (exercise / geometry)
  const cx = size * (safeZone ? 0.71 : 0.78);
  const cy = size * (safeZone ? 0.48 : 0.34);
  const r = size * (safeZone ? 0.105 : 0.135);
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) set(x, y, GOLD);
    }
  }
  const stroke = Math.max(3, size * (safeZone ? 0.024 : 0.030));
  const a = [cx - r * 0.55, cy + r * 0.48];
  const b = [cx + r * 0.55, cy + r * 0.48];
  const c = [cx - r * 0.55, cy - r * 0.48];
  seg(a[0], a[1], b[0], b[1], stroke, NAVY);
  seg(b[0], b[1], c[0], c[1], stroke, NAVY);
  seg(c[0], c[1], a[0], a[1], stroke, NAVY);

  return png(size, size, buf);
}

for (const size of [192, 512]) {
  writeFileSync(`public/icon-${size}.png`, render(size));
}
const densities = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [dpi, scale] of Object.entries(densities)) {
  const dir = `android/app/src/main/res/mipmap-${dpi}`;
  const legacy = render(Math.round(48 * scale));
  writeFileSync(`${dir}/ic_launcher.png`, legacy);
  writeFileSync(`${dir}/ic_launcher_round.png`, legacy);
  writeFileSync(`${dir}/ic_launcher_foreground.png`, render(Math.round(108 * scale), { transparent: true, safeZone: true }));
}
console.log('Generated PWA and Android launcher icons.');
