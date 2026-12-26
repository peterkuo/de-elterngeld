// Custom geometric Basis vs. Plus split-bar icon for de-elterngeld.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n;
      const v = (y + 0.5) / n;
      // Top bar: Basis block (left) + Plus split block (right)
      const topBarBasis = v >= 0.28 && v <= 0.44 && u >= 0.18 && u <= 0.46;
      const topBarPlus = v >= 0.28 && v <= 0.44 && u >= 0.50 && u <= 0.82;
      // Bottom bar: Partner Basis + Bonus accent
      const botBar = v >= 0.56 && v <= 0.72 && u >= 0.18 && u <= 0.64;
      const botBonus = v >= 0.56 && v <= 0.72 && u >= 0.68 && u <= 0.82;

      let rgb = 0x345747;
      if (topBarBasis || botBar) rgb = 0xf5f3ec;
      else if (topBarPlus) rgb = 0xb8cbbd;
      else if (botBonus) rgb = 0xe3c387;

      data.writeUIntBE(rgb, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
