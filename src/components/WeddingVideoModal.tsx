/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Film, Loader2, Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import ganpatiImgSrc from '../assets/images/ganpati_bappa_welcome_bg_1797705946916.jpg';
import coupleImgSrc from '../assets/images/couple_backside_lavender_rose_1797706970279.jpg';

const CANVAS_W = 720;
const CANVAS_H = 1280;
const DURATION_MS = 18500; // 18.5-second celebratory wedding invitation video

const FONT_DISPLAY = `'Cormorant Garamond', Georgia, serif`;
const FONT_SANS = `'DM Sans', system-ui, sans-serif`;
const FONT_MR = `'Noto Sans Devanagari', 'DM Sans', sans-serif`;

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  kind: 'petal' | 'marigold' | 'spark';
  hue: string;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOut(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function sceneAlpha(sec: number, fadeInStart: number, fadeInEnd: number, fadeOutStart: number, fadeOutEnd: number): number {
  if (sec <= fadeInStart || sec >= fadeOutEnd) return 0;
  if (sec < fadeInEnd) return easeInOut((sec - fadeInStart) / (fadeInEnd - fadeInStart));
  if (sec > fadeOutStart) return 1 - easeInOut((sec - fadeOutStart) / (fadeOutEnd - fadeOutStart));
  return 1;
}

function createParticles(): Particle[] {
  const roseColors = ['#F28DA8', '#F9C4D2', '#E5799B', '#FDE2E9', '#D9648A'];
  const marigoldColors = ['#F5A623', '#FFC845', '#FF8C1A', '#FFD97D'];
  const list: Particle[] = [];
  for (let i = 0; i < 60; i++) {
    const seed = Math.sin(i * 78.233) * 43758.5453;
    const r1 = seed - Math.floor(seed);
    const seed2 = Math.sin(i * 39.425 + 1.7) * 29483.1234;
    const r2 = seed2 - Math.floor(seed2);
    const seed3 = Math.sin(i * 12.9898 + 4.2) * 19384.6543;
    const r3 = seed3 - Math.floor(seed3);

    const kind: Particle['kind'] = i < 24 ? 'petal' : i < 38 ? 'marigold' : 'spark';
    list.push({
      x: r1 * CANVAS_W,
      y: r2 * CANVAS_H,
      size: kind === 'spark' ? 2 + r3 * 4 : kind === 'marigold' ? 6 + r3 * 6 : 8 + r3 * 9,
      speedY: kind === 'spark' ? -(22 + r3 * 28) : 48 + r3 * 52,
      driftX: kind === 'spark' ? 12 + r1 * 14 : 20 + r2 * 26,
      phase: r1 * Math.PI * 2,
      rotation: r2 * Math.PI * 2,
      rotSpeed: (r3 - 0.5) * 2.8,
      kind,
      hue:
        kind === 'petal'
          ? roseColors[i % roseColors.length]
          : kind === 'marigold'
          ? marigoldColors[i % marigoldColors.length]
          : i % 2 === 0
          ? '#FFE69C'
          : '#FFFFFF',
    });
  }
  return list;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  scale: number,
  offsetY = 0
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = CANVAS_W / CANVAS_H;
  let drawW = CANVAS_W;
  let drawH = CANVAS_H;
  if (imgRatio > canvasRatio) {
    drawH = CANVAS_H;
    drawW = drawH * imgRatio;
  } else {
    drawW = CANVAS_W;
    drawH = drawW / imgRatio;
  }
  drawW *= scale;
  drawH *= scale;
  const dx = (CANVAS_W - drawW) / 2;
  const dy = (CANVAS_H - drawH) / 2 + offsetY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

function drawGoldDivider(ctx: CanvasRenderingContext2D, cx: number, cy: number, halfW: number, alpha: number) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const grad = ctx.createLinearGradient(cx - halfW, cy, cx + halfW, cy);
  grad.addColorStop(0, 'rgba(196,154,69,0)');
  grad.addColorStop(0.28, 'rgba(196,154,69,0.9)');
  grad.addColorStop(0.5, 'rgba(242,208,132,1)');
  grad.addColorStop(0.72, 'rgba(196,154,69,0.9)');
  grad.addColorStop(1, 'rgba(196,154,69,0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, cy);
  ctx.lineTo(cx + halfW, cy);
  ctx.stroke();

  ctx.fillStyle = '#C99A3B';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 6.5);
  ctx.lineTo(cx + 6.5, cy);
  ctx.lineTo(cx, cy + 6.5);
  ctx.lineTo(cx - 6.5, cy);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeart(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.95, -s * 0.35, -s * 0.55, -s * 1.1, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.55, -s * 1.1, s * 0.95, -s * 0.35, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Draw ornate rotating golden lotus mandala for joyful wedding scenes */
function drawFestiveMandala(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  sec: number,
  alpha: number,
  warmTone = true
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;

  // Soft radiant sun-rays behind mandala
  ctx.save();
  ctx.rotate(sec * 0.14);
  const rayCount = 24;
  for (let i = 0; i < rayCount; i++) {
    ctx.rotate((Math.PI * 2) / rayCount);
    const rg = ctx.createLinearGradient(0, 0, radius * 1.55, 0);
    rg.addColorStop(0, warmTone ? 'rgba(255, 224, 138, 0.34)' : 'rgba(232, 184, 88, 0.25)');
    rg.addColorStop(1, 'rgba(255, 224, 138, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(radius * 1.55, -18);
    ctx.lineTo(radius * 1.55, 18);
    ctx.lineTo(0, 4);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Outer rotating ring of lotus petals
  ctx.save();
  ctx.rotate(-sec * 0.18);
  const petalsOuter = 16;
  ctx.strokeStyle = warmTone ? 'rgba(230, 178, 72, 0.72)' : 'rgba(180, 128, 38, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < petalsOuter; i++) {
    ctx.rotate((Math.PI * 2) / petalsOuter);
    ctx.beginPath();
    ctx.moveTo(radius * 0.55, 0);
    ctx.quadraticCurveTo(radius * 0.85, -radius * 0.22, radius, 0);
    ctx.quadraticCurveTo(radius * 0.85, radius * 0.22, radius * 0.55, 0);
    ctx.stroke();

    ctx.fillStyle = warmTone ? 'rgba(255, 212, 118, 0.22)' : 'rgba(226, 176, 86, 0.14)';
    ctx.fill();
  }
  ctx.restore();

  // Inner delicate lotus ring
  ctx.save();
  ctx.rotate(sec * 0.24);
  const petalsInner = 12;
  ctx.strokeStyle = warmTone ? 'rgba(255, 232, 168, 0.8)' : 'rgba(196, 154, 69, 0.65)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < petalsInner; i++) {
    ctx.rotate((Math.PI * 2) / petalsInner);
    ctx.beginPath();
    ctx.moveTo(radius * 0.22, 0);
    ctx.quadraticCurveTo(radius * 0.45, -radius * 0.16, radius * 0.62, 0);
    ctx.quadraticCurveTo(radius * 0.45, radius * 0.16, radius * 0.22, 0);
    ctx.stroke();
  }
  ctx.restore();

  // Dotted filigree circles
  ctx.strokeStyle = warmTone ? 'rgba(255, 226, 152, 0.65)' : 'rgba(182, 134, 42, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 9]);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}

/** Festive marigold & mango-leaf wedding toran draped gracefully along the top */
function drawMarigoldToran(ctx: CanvasRenderingContext2D, sec: number, dropProgress: number, alpha: number) {
  if (alpha <= 0.01) return;
  const yOffset = -90 * (1 - easeOutCubic(dropProgress));
  ctx.save();
  ctx.translate(0, yOffset);
  ctx.globalAlpha = alpha;

  const loops = 5;
  const segW = CANVAS_W / loops;

  for (let i = 0; i < loops; i++) {
    const x0 = i * segW;
    const x1 = x0 + segW;
    const xm = (x0 + x1) / 2;
    const sway = Math.sin(sec * 1.9 + i * 0.8) * 3.5;

    // Mango leaves along the curve
    const leafCount = 5;
    for (let k = 1; k < leafCount; k++) {
      const t = k / leafCount;
      const lx = x0 + segW * t;
      const ly = 16 + Math.sin(t * Math.PI) * (54 + sway);
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate((t - 0.5) * 0.35 + Math.sin(sec * 2 + k + i) * 0.04);
      ctx.fillStyle = '#3B7A3E';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-11, 22, 0, 44);
      ctx.quadraticCurveTo(11, 22, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Marigold blooms string
    const flowerCount = 9;
    for (let k = 0; k <= flowerCount; k++) {
      const t = k / flowerCount;
      const fx = x0 + segW * t;
      const fy = 14 + Math.sin(t * Math.PI) * (50 + sway);
      const isAlt = (k + i) % 3 === 0;
      ctx.fillStyle = isAlt ? '#F5A623' : (k + i) % 2 === 0 ? '#FFD056' : '#E55A2B';
      ctx.beginPath();
      ctx.arc(fx, fy, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,244,200,0.45)';
      ctx.beginPath();
      ctx.arc(fx - 2.5, fy - 2.5, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hanging rose tassel between loops
    if (i < loops - 1) {
      const tx = x1;
      const ty = 22 + Math.sin(sec * 1.8 + i) * 2.5;
      ctx.strokeStyle = '#C99A3B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx, 0);
      ctx.lineTo(tx, ty + 48);
      ctx.stroke();

      ctx.fillStyle = '#D63E68';
      ctx.beginPath();
      ctx.arc(tx, ty + 22, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFC845';
      ctx.beginPath();
      ctx.arc(tx, ty + 40, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#C99A3B';
      ctx.beginPath();
      ctx.moveTo(tx - 6, ty + 50);
      ctx.lineTo(tx + 6, ty + 50);
      ctx.lineTo(tx, ty + 62);
      ctx.closePath();
      ctx.fill();
    }

    // Subtle highlight bead at center of each garland loop
    ctx.fillStyle = '#FFF1C2';
    ctx.beginPath();
    ctx.arc(xm, 65 + sway, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/** Swinging brass wedding bell */
function drawTempleBell(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, scale: number, alpha: number) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  // Hanging chain
  ctx.strokeStyle = '#C99A3B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 56);
  ctx.stroke();

  // Bell dome
  const grad = ctx.createLinearGradient(-22, 56, 22, 102);
  grad.addColorStop(0, '#8A5612');
  grad.addColorStop(0.35, '#F5D072');
  grad.addColorStop(0.65, '#C88D2B');
  grad.addColorStop(1, '#6C420A');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-10, 56);
  ctx.quadraticCurveTo(-18, 86, -28, 102);
  ctx.lineTo(28, 102);
  ctx.quadraticCurveTo(18, 86, 10, 56);
  ctx.closePath();
  ctx.fill();

  // Bell lip & clapper
  ctx.fillStyle = '#FCE6A4';
  ctx.beginPath();
  ctx.ellipse(0, 102, 29, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8F5A12';
  ctx.beginPath();
  ctx.arc(0, 109, 6.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawOrnateBorder(ctx: CanvasRenderingContext2D, alpha: number, drawProgress = 1, lightBorder = false) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const p = clamp01(drawProgress);
  const pad = 26;
  const innerPad = 38;

  ctx.strokeStyle = lightBorder ? 'rgba(255, 226, 152, 0.88)' : 'rgba(196, 154, 69, 0.85)';
  ctx.lineWidth = 2.2;
  const w = CANVAS_W - pad * 2;
  const h = CANVAS_H - pad * 2;
  ctx.setLineDash([w * 2 + h * 2]);
  ctx.lineDashOffset = (w * 2 + h * 2) * (1 - p);
  ctx.strokeRect(pad, pad, w, h);

  ctx.setLineDash([]);
  ctx.strokeStyle = lightBorder ? 'rgba(255, 244, 208, 0.5)' : 'rgba(218, 178, 92, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.globalAlpha = alpha * p;
  ctx.strokeRect(innerPad, innerPad, CANVAS_W - innerPad * 2, CANVAS_H - innerPad * 2);

  const corners = [
    [innerPad, innerPad],
    [CANVAS_W - innerPad, innerPad],
    [innerPad, CANVAS_H - innerPad],
    [CANVAS_W - innerPad, CANVAS_H - innerPad],
  ];
  ctx.fillStyle = lightBorder ? '#FFE299' : '#C99A3B';
  for (const [x, y] of corners) {
    ctx.beginPath();
    ctx.moveTo(x, y - 7);
    ctx.lineTo(x + 7, y);
    ctx.lineTo(x, y + 7);
    ctx.lineTo(x - 7, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[], sec: number, alpha: number) {
  if (alpha <= 0.01) return;
  ctx.save();
  for (const p of particles) {
    const x = (p.x + Math.sin(sec * 0.95 + p.phase) * p.driftX + CANVAS_W) % CANVAS_W;
    const rawY = p.y + p.speedY * sec;
    const y = ((rawY % (CANVAS_H + 80)) + (CANVAS_H + 80)) % (CANVAS_H + 80) - 40;

    if (p.kind === 'spark') {
      const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(sec * 3.1 + p.phase));
      ctx.globalAlpha = alpha * twinkle * 0.92;
      ctx.fillStyle = p.hue;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.rotation + sec * p.rotSpeed);
      ctx.globalAlpha = alpha * 0.85;
      ctx.fillStyle = p.hue;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.kind === 'marigold' ? p.size * 0.72 : p.size * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/** Draw one complete frame of the joyous 18.5-second wedding celebration video */
function renderWeddingFrame(
  ctx: CanvasRenderingContext2D,
  timeMs: number,
  ganpatiImg: HTMLImageElement | null,
  coupleImg: HTMLImageElement | null,
  particles: Particle[]
) {
  const sec = timeMs / 1000;

  // Base warm ivory-rose silk backdrop
  ctx.fillStyle = '#FFF4EC';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // =========================================================================
  // SCENE 1 (0.0s – 4.0s): Joyous Festive Royal Opening (Toran + Lotus Mandala + Petals)
  // =========================================================================
  if (sec < 4.5) {
    const fadeOut = sec > 3.55 ? 1 - easeInOut((sec - 3.55) / 0.85) : 1;
    const bloom = easeOutCubic(sec / 1.35);

    ctx.save();
    ctx.globalAlpha = fadeOut;

    // Warm festive sunrise gradient (rose-gold, champagne & royal magenta-blush)
    const skyGrad = ctx.createRadialGradient(
      CANVAS_W / 2,
      CANVAS_H * 0.44,
      20,
      CANVAS_W / 2,
      CANVAS_H * 0.48,
      780
    );
    skyGrad.addColorStop(0, '#FFF8E4');
    skyGrad.addColorStop(0.32, '#FCE2C6');
    skyGrad.addColorStop(0.68, '#F5C4D4');
    skyGrad.addColorStop(1, '#E69BB8');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Radiant rotating lotus mandala right at center
    drawFestiveMandala(ctx, CANVAS_W / 2, CANVAS_H * 0.44, 155 + bloom * 75, sec, 0.92 * bloom, false);

    // Soft bright glowing golden ring medallion
    const medalScale = 0.72 + 0.28 * bloom;
    ctx.save();
    ctx.translate(CANVAS_W / 2, CANVAS_H * 0.44);
    ctx.scale(medalScale, medalScale);
    const medalGrad = ctx.createRadialGradient(0, -10, 12, 0, 0, 132);
    medalGrad.addColorStop(0, 'rgba(255, 253, 245, 0.98)');
    medalGrad.addColorStop(0.75, 'rgba(255, 241, 212, 0.92)');
    medalGrad.addColorStop(1, 'rgba(232, 190, 108, 0.85)');
    ctx.fillStyle = medalGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 126, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#C99A3B';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#8E5312';
    ctx.font = `700 22px ${FONT_MR}`;
    ctx.fillText('॥ शुभ विवाह ॥', 0, -28);

    const pulse = 1 + Math.sin(sec * 5.2) * 0.08;
    ctx.fillStyle = '#141414';
    ctx.font = `700 58px ${FONT_DISPLAY}`;
    ctx.fillText('M', -48, 30);
    drawHeart(ctx, 0, 18, 22 * pulse, '#C91A40');
    ctx.fillStyle = '#141414';
    ctx.font = `700 58px ${FONT_DISPLAY}`;
    ctx.fillText('S', 48, 30);

    ctx.fillStyle = '#5C2904';
    ctx.font = `600 18px ${FONT_SANS}`;
    ctx.fillText('11 · 02 · 2027', 0, 74);
    ctx.restore();

    // Swinging festive temple bells + top marigold toran
    drawTempleBell(ctx, 96, 62, Math.sin(sec * 2.5) * 0.11, 0.95, bloom);
    drawTempleBell(ctx, CANVAS_W - 96, 62, -Math.sin(sec * 2.5) * 0.11, 0.95, bloom);
    drawMarigoldToran(ctx, sec, (sec - 0.1) / 1.1, bloom);
    drawOrnateBorder(ctx, 0.95, sec / 1.1, false);
    drawParticles(ctx, particles, sec, 0.92 * bloom);

    // Joyous opening title text rising in smoothly
    const t1 = easeOutCubic((sec - 0.55) / 1.0);
    const rise1 = (1 - t1) * 26;
    ctx.save();
    ctx.globalAlpha = fadeOut * t1;
    ctx.textAlign = 'center';

    ctx.fillStyle = '#7A3804';
    ctx.font = `700 26px ${FONT_MR}`;
    ctx.fillText('तेलंगे परिवार आनंदोत्सव', CANVAS_W / 2, CANVAS_H * 0.67 + rise1);

    ctx.fillStyle = '#141414';
    ctx.font = `700 54px ${FONT_DISPLAY}`;
    ctx.fillText('You Are Cordially', CANVAS_W / 2, CANVAS_H * 0.74 + rise1);
    ctx.fillStyle = '#8E5312';
    ctx.font = `italic 700 54px ${FONT_DISPLAY}`;
    ctx.fillText('Invited to Celebrate', CANVAS_W / 2, CANVAS_H * 0.795 + rise1);

    drawGoldDivider(ctx, CANVAS_W / 2, CANVAS_H * 0.835 + rise1, 145, fadeOut * t1);

    ctx.fillStyle = '#2D2926';
    ctx.font = `600 26px ${FONT_MR}`;
    ctx.fillText('आपले सहर्ष स्वागत आहे', CANVAS_W / 2, CANVAS_H * 0.88 + rise1);
    ctx.restore();

    // Very brief velvet shimmer opener (first 0.45s only so it pops vibrantly immediately)
    if (sec < 0.45) {
      ctx.fillStyle = `rgba(255, 240, 210, ${(1 - sec / 0.45) * 0.65})`;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    ctx.restore();
  }

  // =========================================================================
  // SCENE 2 (3.6s – 8.1s): Grand Festive Ganpati Bappa Blessing
  // =========================================================================
  const ganpatiA = sceneAlpha(sec, 3.5, 4.5, 7.2, 8.1);
  if (ganpatiA > 0.01) {
    ctx.save();
    ctx.globalAlpha = ganpatiA;
    if (ganpatiImg && ganpatiImg.complete) {
      const progress = clamp01((sec - 3.5) / 4.6);
      drawCoverImage(ctx, ganpatiImg, 1.03 + progress * 0.08, -12);
    } else {
      ctx.fillStyle = '#FAF1E4';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    // Soft top & bottom ivory luminance veils so text stays bold and crystal clear
    const topVeil = ctx.createLinearGradient(0, 0, 0, 405);
    topVeil.addColorStop(0, 'rgba(255, 249, 238, 0.94)');
    topVeil.addColorStop(0.6, 'rgba(255, 249, 238, 0.68)');
    topVeil.addColorStop(1, 'rgba(255, 249, 238, 0)');
    ctx.fillStyle = topVeil;
    ctx.fillRect(0, 0, CANVAS_W, 405);

    const botVeil = ctx.createLinearGradient(0, CANVAS_H - 340, 0, CANVAS_H);
    botVeil.addColorStop(0, 'rgba(255, 249, 238, 0)');
    botVeil.addColorStop(0.55, 'rgba(255, 249, 238, 0.74)');
    botVeil.addColorStop(1, 'rgba(255, 249, 238, 0.95)');
    ctx.fillStyle = botVeil;
    ctx.fillRect(0, CANVAS_H - 340, CANVAS_W, 340);

    drawMarigoldToran(ctx, sec, 1, ganpatiA * 0.95);
    drawOrnateBorder(ctx, ganpatiA, 1, false);
    drawParticles(ctx, particles, sec, ganpatiA * 0.9);

    const t2 = easeOutCubic((sec - 3.9) / 0.95);
    const rise2 = (1 - t2) * 24;
    ctx.globalAlpha = ganpatiA * t2;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8E5312';
    ctx.font = `700 22px ${FONT_MR}`;
    ctx.fillText('॥ श्री गणेशाय नमः ॥   ॥ श्री खंडोबा प्रसन्न ॥', CANVAS_W / 2, 134 + rise2);

    ctx.fillStyle = '#6B360A';
    ctx.font = `600 21px ${FONT_MR}`;
    ctx.fillText('तेलंगे परिवार विवाह सोहळा', CANVAS_W / 2, 174 + rise2);

    ctx.fillStyle = '#141414';
    ctx.font = `700 50px ${FONT_DISPLAY}`;
    ctx.fillText('Welcome to Our', CANVAS_W / 2, 236 + rise2);
    ctx.fillStyle = '#8E6B24';
    ctx.font = `italic 700 48px ${FONT_DISPLAY}`;
    ctx.fillText('Wedding Celebration', CANVAS_W / 2, 288 + rise2);

    ctx.fillStyle = '#2D2926';
    ctx.font = `700 28px ${FONT_MR}`;
    ctx.fillText('लग्नसोहळ्यात आपले सहर्ष स्वागत आहे', CANVAS_W / 2, CANVAS_H - 126 - rise2 * 0.35);
    drawGoldDivider(ctx, CANVAS_W / 2, CANVAS_H - 88, 135, ganpatiA * t2);
    ctx.restore();
  }

  // =========================================================================
  // SCENE 3 (7.4s – 12.3s): Lavender-Rose Couple Reveal + Madhav ♥ Samiksha
  // =========================================================================
  const coupleA = sceneAlpha(sec, 7.4, 8.35, 11.4, 12.3);
  if (coupleA > 0.01) {
    ctx.save();
    ctx.globalAlpha = coupleA;
    if (coupleImg && coupleImg.complete) {
      const progress = clamp01((sec - 7.4) / 4.9);
      drawCoverImage(ctx, coupleImg, 1.04 + progress * 0.07, 0);
    } else {
      ctx.fillStyle = '#EFE3EC';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    const scrim = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    scrim.addColorStop(0, 'rgba(255, 249, 252, 0.90)');
    scrim.addColorStop(0.35, 'rgba(255, 248, 251, 0.56)');
    scrim.addColorStop(0.7, 'rgba(250, 241, 246, 0.52)');
    scrim.addColorStop(1, 'rgba(255, 249, 244, 0.94)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    drawOrnateBorder(ctx, coupleA, 1, false);
    drawParticles(ctx, particles, sec, coupleA * 0.95);

    const t3 = easeOutCubic((sec - 7.8) / 1.0);
    const rise3 = (1 - t3) * 26;
    ctx.globalAlpha = coupleA * t3;
    ctx.textAlign = 'center';

    ctx.fillStyle = '#8E6B24';
    ctx.font = `600 20px ${FONT_SANS}`;
    ctx.fillText('SHUBH VIVAAH  ·  शुभ विवाह', CANVAS_W / 2, 165 + rise3);
    drawGoldDivider(ctx, CANVAS_W / 2, 198 + rise3, 125, coupleA * t3);

    const pulse = 1 + Math.sin(sec * 5.2) * 0.09;
    ctx.fillStyle = '#141414';
    ctx.font = `700 84px ${FONT_DISPLAY}`;
    ctx.fillText('Madhav', CANVAS_W / 2, 315 + rise3);

    drawHeart(ctx, CANVAS_W / 2, 376 + rise3, 28 * pulse, '#C91A40');

    ctx.fillStyle = '#141414';
    ctx.font = `700 84px ${FONT_DISPLAY}`;
    ctx.fillText('Samiksha', CANVAS_W / 2, 466 + rise3);

    ctx.fillStyle = '#2D2926';
    ctx.font = `700 30px ${FONT_MR}`;
    ctx.fillText('चि. माधव व चि. सौ. कां. समिक्षा', CANVAS_W / 2, 532 + rise3);

    ctx.fillStyle = '#2D2926';
    ctx.font = `italic 600 33px ${FONT_DISPLAY}`;
    ctx.fillText('Two hearts, one blessing', CANVAS_W / 2, CANVAS_H - 170 - rise3 * 0.35);
    ctx.fillStyle = '#5A2D46';
    ctx.font = `600 26px ${FONT_MR}`;
    ctx.fillText('दोन मनांचे शुभ मिलन', CANVAS_W / 2, CANVAS_H - 122 - rise3 * 0.35);
    ctx.restore();
  }

  // =========================================================================
  // SCENE 4 (11.7s – 16.2s): Joyous Royal Date, Muhurat & Venue Card
  // =========================================================================
  const cardA = sceneAlpha(sec, 11.6, 12.5, 15.3, 16.2);
  if (cardA > 0.01) {
    ctx.save();
    ctx.globalAlpha = cardA;

    const bgGrad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
    bgGrad.addColorStop(0, '#FCEFE4');
    bgGrad.addColorStop(0.5, '#F5DDE8');
    bgGrad.addColorStop(1, '#F8E7C8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    drawFestiveMandala(ctx, CANVAS_W / 2, CANVAS_H / 2, 290, sec, 0.25 * cardA, false);
    drawMarigoldToran(ctx, sec, 1, cardA * 0.9);
    drawOrnateBorder(ctx, cardA, 1, false);
    drawParticles(ctx, particles, sec, cardA * 0.85);

    const t4 = easeOutCubic((sec - 11.9) / 0.95);
    const scale4 = 0.94 + 0.06 * t4;
    ctx.save();
    ctx.translate(CANVAS_W / 2, CANVAS_H / 2 + 24);
    ctx.scale(scale4, scale4);
    ctx.translate(-CANVAS_W / 2, -CANVAS_H / 2);

    ctx.shadowColor = 'rgba(84, 48, 20, 0.16)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = 'rgba(255, 253, 249, 0.95)';
    drawRoundedRect(ctx, 72, 240, CANVAS_W - 144, 780, 36);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(196, 154, 69, 0.72)';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#8E6B24';
    ctx.font = `600 20px ${FONT_SANS}`;
    ctx.fillText('SAVE THE DATE  ·  शुभ मुहूर्त', CANVAS_W / 2, 326);

    drawGoldDivider(ctx, CANVAS_W / 2, 358, 120, cardA);

    ctx.fillStyle = '#141414';
    ctx.font = `700 46px ${FONT_DISPLAY}`;
    ctx.fillText('Thursday', CANVAS_W / 2, 434);
    ctx.font = `700 56px ${FONT_DISPLAY}`;
    ctx.fillText('11 February 2027', CANVAS_W / 2, 498);

    ctx.fillStyle = '#8E5312';
    ctx.font = `700 32px ${FONT_SANS}`;
    ctx.fillText('12:31 PM IST', CANVAS_W / 2, 558);
    ctx.fillStyle = '#2D2926';
    ctx.font = `600 24px ${FONT_MR}`;
    ctx.fillText('माघ शु. ०५ शके १९४८  ·  दुपारी १२:३१ वाजता', CANVAS_W / 2, 602);

    drawGoldDivider(ctx, CANVAS_W / 2, 650, 155, cardA);

    ctx.fillStyle = '#8E6B24';
    ctx.font = `600 18px ${FONT_SANS}`;
    ctx.fillText('WEDDING VENUE  ·  विवाह स्थळ', CANVAS_W / 2, 706);

    ctx.fillStyle = '#141414';
    ctx.font = `700 42px ${FONT_DISPLAY}`;
    ctx.fillText('Hanuman Mandir', CANVAS_W / 2, 764);
    ctx.fillStyle = '#2D2926';
    ctx.font = `500 26px ${FONT_SANS}`;
    ctx.fillText('Sawali, Tal. Kamalnagar, Dist. Bidar', CANVAS_W / 2, 808);
    ctx.font = `600 24px ${FONT_MR}`;
    ctx.fillText('हनुमान मंदिर, सावळी, ता. कमलनगर, जि. बिदर', CANVAS_W / 2, 850);

    drawGoldDivider(ctx, CANVAS_W / 2, 898, 100, cardA);

    ctx.fillStyle = '#5C2904';
    ctx.font = `600 22px ${FONT_MR}`;
    ctx.fillText('हळदी व देवकार्य: बुधवार, १०/०२/२०२७ · स्वगृही', CANVAS_W / 2, 954);
    ctx.restore();

    ctx.restore();
  }

  // =========================================================================
  // SCENE 5 (15.5s – 18.5s): Bright Joyous Grand Finale (Floral Wreath + M ♥ S + Signature)
  // =========================================================================
  const endA = sceneAlpha(sec, 15.4, 16.3, 18.0, 18.5);
  if (endA > 0.01) {
    ctx.save();
    ctx.globalAlpha = endA;

    // Bright warm celebratory champagne-rose silk gradient
    const endBg = ctx.createRadialGradient(
      CANVAS_W / 2,
      CANVAS_H * 0.43,
      30,
      CANVAS_W / 2,
      CANVAS_H * 0.48,
      780
    );
    endBg.addColorStop(0, '#FFFDF7');
    endBg.addColorStop(0.38, '#FCE8D5');
    endBg.addColorStop(0.74, '#F6CEDD');
    endBg.addColorStop(1, '#EBB2C8');
    ctx.fillStyle = endBg;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    drawFestiveMandala(ctx, CANVAS_W / 2, CANVAS_H * 0.41, 200, sec, 0.85 * endA, false);
    drawMarigoldToran(ctx, sec, 1, endA * 0.95);
    drawTempleBell(ctx, 96, 62, Math.sin(sec * 2.4) * 0.09, 0.92, endA);
    drawTempleBell(ctx, CANVAS_W - 96, 62, -Math.sin(sec * 2.4) * 0.09, 0.92, endA);
    drawOrnateBorder(ctx, endA, 1, false);
    drawParticles(ctx, particles, sec, endA);

    // Ornate celebratory monogram emblem
    const pulseEnd = 1 + Math.sin(sec * 5.0) * 0.09;
    ctx.save();
    ctx.translate(CANVAS_W / 2, CANVAS_H * 0.41);
    ctx.fillStyle = 'rgba(255, 253, 248, 0.96)';
    ctx.beginPath();
    ctx.arc(0, 0, 118, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#C99A3B';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#141414';
    ctx.font = `700 56px ${FONT_DISPLAY}`;
    ctx.fillText('M', -46, 18);
    drawHeart(ctx, 0, 6, 22 * pulseEnd, '#C91A40');
    ctx.fillStyle = '#141414';
    ctx.font = `700 56px ${FONT_DISPLAY}`;
    ctx.fillText('S', 46, 18);
    ctx.fillStyle = '#8E5312';
    ctx.font = `600 18px ${FONT_SANS}`;
    ctx.fillText('FOREVER TOGETHER', 0, 62);
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#141414';
    ctx.font = `700 46px ${FONT_DISPLAY}`;
    ctx.fillText('We Look Forward to', CANVAS_W / 2, CANVAS_H * 0.635);
    ctx.fillStyle = '#8E5312';
    ctx.font = `italic 700 50px ${FONT_DISPLAY}`;
    ctx.fillText('Celebrating With You', CANVAS_W / 2, CANVAS_H * 0.688);

    drawGoldDivider(ctx, CANVAS_W / 2, CANVAS_H * 0.728, 135, endA);

    ctx.fillStyle = '#2D2926';
    ctx.font = `700 26px ${FONT_MR}`;
    ctx.fillText('समस्त तेलंगे परिवार बंधु-मित्र, सावळी', CANVAS_W / 2, CANVAS_H * 0.778);

    ctx.fillStyle = '#141414';
    ctx.font = `700 30px ${FONT_DISPLAY}`;
    ctx.fillText('Madhav  ♥  Samiksha  ·  11 Feb 2027', CANVAS_W / 2, CANVAS_H * 0.832);

    ctx.fillStyle = '#2D2926';
    ctx.font = `italic 600 22px ${FONT_DISPLAY}`;
    ctx.fillText('Art by Indrajeet', CANVAS_W / 2, CANVAS_H * 0.918);
    ctx.restore();
  }

  // Luminous golden silk light sweep between scenes (3.65s, 7.55s, 11.75s, 15.5s)
  for (const tCenter of [3.65, 7.55, 11.75, 15.55]) {
    if (Math.abs(sec - tCenter) < 0.42) {
      const w = 1 - Math.abs(sec - tCenter) / 0.42;
      const flash = ctx.createRadialGradient(CANVAS_W / 2, CANVAS_H / 2, 10, CANVAS_W / 2, CANVAS_H / 2, 680);
      flash.addColorStop(0, `rgba(255, 245, 212, ${0.52 * w * w})`);
      flash.addColorStop(1, 'rgba(255, 224, 160, 0)');
      ctx.fillStyle = flash;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }
  }
}

interface WeddingVideoModalProps {
  onClose: () => void;
  onToast: (msg: string) => void;
  muted: boolean;
  onToggleMute: () => void;
  onSyncSong: (playing: boolean, restart?: boolean) => void;
}

export default function WeddingVideoModal({
  onClose,
  onToast,
  muted,
  onToggleMute,
  onSyncSong,
}: WeddingVideoModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>(createParticles());
  const ganpatiImgRef = useRef<HTMLImageElement | null>(null);
  const coupleImgRef = useRef<HTMLImageElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const playStartWallRef = useRef<number>(0);
  const playOffsetMsRef = useRef<number>(0);

  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMs, setCurrentMs] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const drawAt = useCallback((ms: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderWeddingFrame(ctx, ms, ganpatiImgRef.current, coupleImgRef.current, particlesRef.current);
  }, []);

  const startPlayback = useCallback(
    (fromMs: number, restartSong = false) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      const clampedFrom = fromMs >= DURATION_MS - 100 ? 0 : fromMs;
      playOffsetMsRef.current = clampedFrom;
      playStartWallRef.current = performance.now();
      setIsPlaying(true);

      // Play the EXACT same wedding YouTube song (10s-40s loop) synced with the video!
      onSyncSong(true, restartSong || clampedFrom === 0);

      const tick = (now: number) => {
        const elapsed = playOffsetMsRef.current + (now - playStartWallRef.current);
        const clamped = Math.min(DURATION_MS, elapsed);
        drawAt(clamped);
        setCurrentMs(clamped);
        if (elapsed >= DURATION_MS) {
          setIsPlaying(false);
          onSyncSong(false);
          rafRef.current = null;
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [drawAt, onSyncSong]
  );

  const pausePlayback = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsPlaying(false);
    onSyncSong(false);
  }, [onSyncSong]);

  // Preload real artwork & fonts, then start celebration video with the same song
  useEffect(() => {
    let active = true;
    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(img);
        img.src = src;
      });

    void Promise.all([
      loadImg(ganpatiImgSrc),
      loadImg(coupleImgSrc),
      document.fonts?.ready ?? Promise.resolve(),
    ]).then(([g, c]) => {
      if (!active) return;
      ganpatiImgRef.current = g;
      coupleImgRef.current = c;
      setImagesLoaded(true);
      drawAt(0);
      startPlayback(0, true);
    });

    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [drawAt, startPlayback]);

  const handleTogglePlay = () => {
    if (isExporting) return;
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback(currentMs >= DURATION_MS - 100 ? 0 : currentMs, currentMs >= DURATION_MS - 100);
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isExporting) return;
    const val = Number(e.target.value);
    pausePlayback();
    setCurrentMs(val);
    drawAt(val);
  };

  const handleDownloadVideo = async () => {
    if (isExporting || !canvasRef.current) return;
    if (typeof MediaRecorder === 'undefined') {
      onToast('Video recording is not supported in this browser.');
      return;
    }

    pausePlayback();
    setIsExporting(true);
    setExportProgress(0);
    onToast('Creating 18.5s wedding video... · व्हिडिओ तयार होत आहे');

    const canvas = canvasRef.current;
    const videoStream = canvas.captureStream(30);

    const candidateTypes = [
      'video/mp4;codecs=avc1.42E01E',
      'video/mp4',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ];
    const mimeType = candidateTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
    const isMp4 = mimeType.includes('mp4');

    const chunks: BlobPart[] = [];
    let recorder: MediaRecorder;
    try {
      recorder = mimeType
        ? new MediaRecorder(videoStream, { mimeType, videoBitsPerSecond: 3_800_000 })
        : new MediaRecorder(videoStream);
    } catch {
      recorder = new MediaRecorder(videoStream);
    }

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const donePromise = new Promise<void>((resolve) => {
      recorder.onstop = () => resolve();
    });

    recorder.start(200);
    const start = performance.now();

    await new Promise<void>((resolve) => {
      const step = (now: number) => {
        const elapsed = now - start;
        const clamped = Math.min(DURATION_MS, elapsed);
        drawAt(clamped);
        setCurrentMs(clamped);
        setExportProgress(Math.round((clamped / DURATION_MS) * 100));
        if (elapsed >= DURATION_MS) {
          resolve();
          return;
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

    recorder.stop();
    await donePromise;

    const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Madhav-Samiksha-Wedding-Invite.${isMp4 ? 'mp4' : 'webm'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);

    setIsExporting(false);
    setExportProgress(100);
    onToast('Video downloaded! Add song on WhatsApp/Reels if sharing · डाउनलोड झाले');
  };

  const formattedSec = (ms: number) => `${(ms / 1000).toFixed(1)}s`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Video"
      className="fixed inset-0 z-[90] bg-[#1A0D14]/86 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-5"
      onClick={() => {
        pausePlayback();
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-[410px] max-h-[95dvh] rounded-[28px] bg-[#FFF8F1] border border-[#C49A45]/60 shadow-[0_24px_80px_rgba(40,14,24,0.45)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-[#C49A45]/30 bg-gradient-to-r from-[#FFF5EA] via-[#FCEEF3] to-[#FFF5EA] shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Film className="w-4 h-4 text-[#8E5312] shrink-0" />
            <span className="font-[var(--font-display)] text-lg font-bold text-[#141414] truncate">
              Wedding Video
            </span>
            <span className="text-[11px] font-semibold text-[#8E6B24] whitespace-nowrap">
              · 18.5s
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              pausePlayback();
              onClose();
            }}
            aria-label="Close video"
            className="w-8 h-8 rounded-full bg-[#3B2230]/8 hover:bg-[#3B2230]/15 text-[#3B2230] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 9:16 Portrait Video Stage */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center bg-gradient-to-b from-[#FBF0E4] to-[#F3E2EC] p-2.5">
          <div className="relative h-full max-h-[60dvh] aspect-[9/16] rounded-2xl overflow-hidden border border-[#C49A45]/55 shadow-[0_14px_34px_-12px_rgba(84,48,20,0.3)]">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="w-full h-full block bg-[#FFF4EC]"
            />

            {!imagesLoaded && (
              <div className="absolute inset-0 bg-[#FFF4EC] flex flex-col items-center justify-center gap-2 text-[#8E5312]">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="text-xs font-semibold">Preparing celebration video...</span>
              </div>
            )}

            {isExporting && (
              <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#2A1520]/90 border border-[#E8CB86]/65 px-3 py-2 text-center">
                <p className="text-[11px] font-semibold text-[#FFF3D6]">
                  Saving video... {exportProgress}%
                </p>
                <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden mt-1.5">
                  <div
                    className="h-full bg-[#E8CB86] transition-all duration-100"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Controls Footer */}
        <div className="px-4 pt-2.5 pb-4 bg-[#FFF9F2] border-t border-[#C49A45]/25 flex flex-col gap-2.5 shrink-0">
          {/* Scrub Progress Bar */}
          <div className="flex items-center gap-2.5">
            <span className="text-[10.5px] font-semibold tabular-nums text-[#5C2904] w-9 text-right">
              {formattedSec(currentMs)}
            </span>
            <input
              type="range"
              min={0}
              max={DURATION_MS}
              step={50}
              value={currentMs}
              onChange={handleScrub}
              disabled={isExporting}
              aria-label="Video timeline"
              className="flex-1 accent-[#A87419] h-1.5 cursor-pointer disabled:opacity-40"
            />
            <span className="text-[10.5px] font-medium tabular-nums text-[#7E5E6F] w-9">
              {formattedSec(DURATION_MS)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={isExporting || !imagesLoaded}
              className="min-h-[40px] px-4 rounded-full bg-[#3B2230] hover:bg-[#4D2C3E] text-[#FFFDF8] text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => startPlayback(0, true)}
              disabled={isExporting || !imagesLoaded}
              aria-label="Replay video"
              className="w-10 h-10 rounded-full border border-[#C49A45]/45 bg-white text-[#4D2C3E] hover:bg-[#FFF5E6] flex items-center justify-center disabled:opacity-40 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              disabled={isExporting}
              aria-label={muted ? 'Unmute wedding song' : 'Mute wedding song'}
              className="w-10 h-10 rounded-full border border-[#C49A45]/45 bg-white text-[#4D2C3E] hover:bg-[#FFF5E6] flex items-center justify-center disabled:opacity-40 cursor-pointer"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-[#8A697A]" /> : <Volume2 className="w-3.5 h-3.5 text-[#8E5312]" />}
            </button>

            <button
              type="button"
              onClick={() => void handleDownloadVideo()}
              disabled={isExporting || !imagesLoaded}
              className="flex-1 min-h-[40px] px-3 rounded-full btn-gold-shimmer text-[#FFFDF8] text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-transform disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                  <span>{exportProgress}%</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Download</span>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-[10px] font-medium text-[#7E5E6F]">
            Plays the same wedding song while watching · डाउनलोडमध्ये ऑडिओ मर्यादेमुळे मूक व्हिडिओ जतन होतो
          </p>
        </div>
      </div>
    </div>
  );
}
