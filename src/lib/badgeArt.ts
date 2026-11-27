// Draws the access badge (front and back) and the lanyard strap onto canvases.
// The 3D scene uses them as textures; the static fallback shows the front directly.
import { rosetteBundle, waveField } from "./guilloche";

export const BADGE_W = 1024;
export const BADGE_H = 1440;

const INK = "#0B1222";
const MUTED = "#4A5670";
const BLUE = "#1E56F0";
const CARD = "#F6F8FB";
const DISPLAY = '"Bricolage Grotesque Variable", "Bricolage Grotesque", sans-serif';
const TEXT = '"Geist Variable", "Geist", sans-serif';

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function strokePaths(ctx: CanvasRenderingContext2D, paths: string[], color: string, width: number) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  for (const d of paths) ctx.stroke(new Path2D(d));
  ctx.restore();
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number) {
  ctx.letterSpacing = `${spacing}px`;
  ctx.fillText(text, x, y);
  ctx.letterSpacing = "0px";
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function fontsReady() {
  try {
    await Promise.all([
      document.fonts.load(`800 96px ${DISPLAY}`),
      document.fonts.load(`500 32px ${TEXT}`),
      document.fonts.load(`600 24px ${TEXT}`),
    ]);
  } catch {
    /* fall back to whatever is available */
  }
}

// Deterministic bar widths so the barcode never changes between loads.
function barcode(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  let seed = 20270526;
  const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  let cx = x;
  ctx.fillStyle = INK;
  while (cx < x + w) {
    const bw = 2 + Math.floor(rand() * 4) * 2;
    if (rand() > 0.38) ctx.fillRect(cx, y, bw, h);
    cx += bw + 2;
  }
}

function microprint(ctx: CanvasRenderingContext2D, y: number, color: string) {
  ctx.save();
  ctx.font = `600 13px ${TEXT}`;
  ctx.fillStyle = color;
  const unit = "GREVAANSINGH·ACCESS·";
  let line = "";
  while (ctx.measureText(line).width < BADGE_W) line += unit;
  spaced(ctx, line, 0, y, 1.2);
  ctx.restore();
}

export async function drawBadgeFront(photoSrc: string): Promise<HTMLCanvasElement> {
  await fontsReady();
  const photo = await loadImage(photoSrc);
  const c = document.createElement("canvas");
  c.width = BADGE_W;
  c.height = BADGE_H;
  const ctx = c.getContext("2d")!;

  // Card stock with faint security lines.
  ctx.fillStyle = CARD;
  ctx.fillRect(0, 0, BADGE_W, BADGE_H);
  strokePaths(ctx, waveField(BADGE_W, BADGE_H, 46, 9, 0.011, 0.3), "rgba(30,86,240,0.06)", 1.4);

  // Header band.
  ctx.fillStyle = BLUE;
  ctx.fillRect(0, 0, BADGE_W, 330);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, BADGE_W, 330);
  ctx.clip();
  strokePaths(ctx, waveField(BADGE_W, 330, 14, 7, 0.014, 0.42), "rgba(255,255,255,0.16)", 1.6);
  strokePaths(ctx, rosetteBundle(880, 170, 250, 6), "rgba(255,255,255,0.28)", 1.6);
  ctx.restore();

  // Slot punch for the lanyard clip.
  ctx.fillStyle = "rgba(6,12,28,0.42)";
  rr(ctx, 432, 44, 160, 32, 16);
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 104px ${DISPLAY}`;
  spaced(ctx, "ACCESS", 70, 214, 2);
  ctx.font = `500 30px ${TEXT}`;
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  spaced(ctx, "ANALYST  ·  CLASS OF 2027", 74, 272, 3);

  // Photo.
  const px = 70, py = 392, pw = 400, ph = 500;
  ctx.save();
  rr(ctx, px, py, pw, ph, 24);
  ctx.clip();
  const s = Math.max(pw / photo.width, ph / photo.height);
  const dw = photo.width * s, dh = photo.height * s;
  ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
  ctx.restore();
  ctx.strokeStyle = "rgba(11,18,34,0.14)";
  ctx.lineWidth = 2;
  rr(ctx, px, py, pw, ph, 24);
  ctx.stroke();

  // Smart-card chip.
  const gx = 524, gy = 404;
  const gold = ctx.createLinearGradient(gx, gy, gx + 150, gy + 112);
  gold.addColorStop(0, "#E9D49B");
  gold.addColorStop(0.5, "#C9A54E");
  gold.addColorStop(1, "#F1E2B4");
  ctx.fillStyle = gold;
  rr(ctx, gx, gy, 150, 112, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(90,66,16,0.55)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(gx + 50, gy); ctx.lineTo(gx + 50, gy + 112);
  ctx.moveTo(gx + 100, gy); ctx.lineTo(gx + 100, gy + 112);
  ctx.moveTo(gx, gy + 38); ctx.lineTo(gx + 50, gy + 38);
  ctx.moveTo(gx, gy + 74); ctx.lineTo(gx + 50, gy + 74);
  ctx.moveTo(gx + 100, gy + 38); ctx.lineTo(gx + 150, gy + 38);
  ctx.moveTo(gx + 100, gy + 74); ctx.lineTo(gx + 150, gy + 74);
  ctx.stroke();

  // Holographic foil seal.
  const hx = 862, hy = 460, hr = 66;
  const foil = ctx.createConicGradient(0.6, hx, hy);
  ["#B9E6FF", "#D9C2FF", "#FFD6E8", "#FFF2C2", "#C8FFE4", "#B9E6FF"].forEach((col, i, a) =>
    foil.addColorStop(i / (a.length - 1), col),
  );
  ctx.fillStyle = foil;
  ctx.beginPath();
  ctx.arc(hx, hy, hr, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(hx, hy, hr, 0, Math.PI * 2);
  ctx.clip();
  strokePaths(ctx, rosetteBundle(hx, hy, 124, 4, 84, 30), "rgba(255,255,255,0.85)", 1.2);
  ctx.restore();

  // Fields.
  const field = (label: string, lines: string[], x: number, y: number) => {
    ctx.font = `600 22px ${TEXT}`;
    ctx.fillStyle = MUTED;
    spaced(ctx, label, x, y, 3);
    ctx.font = `500 34px ${TEXT}`;
    ctx.fillStyle = INK;
    lines.forEach((l, i) => ctx.fillText(l, x, y + 48 + i * 44));
  };
  field("APPLYING FOR", ["GRC & audit", "Security operations", "Finance analysis"], 524, 604);
  field("VALID THROUGH", ["May 2027"], 524, 808);

  // Name.
  ctx.fillStyle = INK;
  ctx.font = `800 98px ${DISPLAY}`;
  spaced(ctx, "GREVAAN SINGH", 66, 1012, 0);
  ctx.font = `500 33px ${TEXT}`;
  ctx.fillStyle = MUTED;
  ctx.fillText("Finance & Technology  ·  Bentley University", 70, 1066);

  microprint(ctx, 1118, "rgba(30,86,240,0.55)");
  microprint(ctx, 1136, "rgba(30,86,240,0.35)");

  barcode(ctx, 70, 1186, 520, 124);
  ctx.font = `600 24px ${TEXT}`;
  ctx.fillStyle = MUTED;
  spaced(ctx, "ID  GS-2027", 640, 1214, 3);
  ctx.font = `500 30px ${TEXT}`;
  ctx.fillStyle = INK;
  ctx.fillText("Issued Nov 2026", 640, 1262);
  ctx.fillText("Waltham, MA", 640, 1302);

  ctx.fillStyle = BLUE;
  ctx.fillRect(0, BADGE_H - 22, BADGE_W, 22);
  return c;
}

export async function drawBadgeBack(): Promise<HTMLCanvasElement> {
  await fontsReady();
  const c = document.createElement("canvas");
  c.width = BADGE_W;
  c.height = BADGE_H;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = BLUE;
  ctx.fillRect(0, 0, BADGE_W, BADGE_H);
  strokePaths(ctx, waveField(BADGE_W, BADGE_H, 52, 10, 0.01, 0.28), "rgba(255,255,255,0.1)", 1.4);
  strokePaths(ctx, rosetteBundle(BADGE_W / 2, 600, 760, 8), "rgba(255,255,255,0.22)", 1.6);
  ctx.fillStyle = "rgba(6,12,28,0.42)";
  rr(ctx, 432, 44, 160, 32, 16);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 112px ${DISPLAY}`;
  ctx.fillText("If found,", BADGE_W / 2, 1020);
  ctx.fillText("please hire.", BADGE_W / 2, 1130);
  ctx.font = `500 34px ${TEXT}`;
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.fillText("singhgrevaan@yahoo.com", BADGE_W / 2, 1220);
  ctx.textAlign = "left";
  microprint(ctx, 1300, "rgba(255,255,255,0.45)");
  microprint(ctx, 1318, "rgba(255,255,255,0.3)");
  return c;
}

export async function drawStrap(): Promise<HTMLCanvasElement> {
  await fontsReady();
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#1749D6";
  ctx.fillRect(0, 0, 1024, 64);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(0, 4, 1024, 2);
  ctx.fillRect(0, 58, 1024, 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 26px ${TEXT}`;
  ctx.textBaseline = "middle";
  spaced(ctx, "GREVAAN SINGH   ·   ANALYST ACCESS   ·", 24, 33, 4);
  return c;
}
