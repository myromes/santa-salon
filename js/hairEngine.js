// Interactive Tapered Multi-Segment Hair & Beard Physics Engine
// Renders silky, pointed, layered locks (no blocky ovals!) with smooth chain physics

import { buildHairPreset, buildBeardPreset, SEGMENTS, DEFAULT_WHITE } from './presets.js';

const PI2 = Math.PI * 2;
const INV_SEGMENTS = 1 / SEGMENTS;
const NODE_COUNT = SEGMENTS + 1;

// Reusable module-level scratch buffers for ribbon geometry (zero per-frame typed-array allocations!)
const _lx = new Float32Array(NODE_COUNT);
const _ly = new Float32Array(NODE_COUNT);
const _rx = new Float32Array(NODE_COUNT);
const _ry = new Float32Array(NODE_COUNT);

// Blow Dryer fan strength presets (Low gentle breeze, Med classic fan, High turbo gale)
const DRYER_PROFILES = {
  low: {
    forceMul: 0.55,
    styleMul: 0.6,
    range: 220,
    coneSpread: 115,
    windChance: 0.52,
    windCount: 1,
    windSpeed: 190,
    streakBase: 14,
    jitter: 20,
  },
  medium: {
    forceMul: 1.0,
    styleMul: 1.0,
    range: 320,
    coneSpread: 155,
    windChance: 0.82,
    windCount: 2,
    windSpeed: 280,
    streakBase: 18,
    jitter: 36,
  },
  high: {
    forceMul: 1.85,
    styleMul: 1.45,
    range: 460,
    coneSpread: 205,
    windChance: 1.0,
    windCount: 3,
    windSpeed: 410,
    streakBase: 24,
    jitter: 68,
  },
};

// Precomputed plush-taper profile lookup tables (eliminates ~6,000 Math.pow/Math.sin calls per frame!)
const _PROF_BODY = new Float32Array(NODE_COUNT);
const _PROF_TIP = new Float32Array(NODE_COUNT);
for (let i = 0; i < NODE_COUNT; i++) {
  const u = i / SEGMENTS;
  const bodyFullness = Math.pow(Math.max(0, 1 - Math.pow(u, 1.95)), 0.68);
  const swell = 1 + Math.sin(u * Math.PI) * 0.12;
  _PROF_BODY[i] = bodyFullness * swell;
  _PROF_TIP[i] = 1 - u * 0.72;
}

// Standalone ribbon path tracer (eliminates per-strand closure allocation!)
function _traceRibbon(ctx, nodes, count, softTip, ox, oy) {
  ctx.beginPath();
  ctx.moveTo(_lx[0] + ox, _ly[0] + oy);
  for (let i = 1; i < count - 1; i++) {
    const mx = (_lx[i] + _lx[i + 1]) * 0.5 + ox;
    const my = (_ly[i] + _ly[i + 1]) * 0.5 + oy;
    ctx.quadraticCurveTo(_lx[i] + ox, _ly[i] + oy, mx, my);
  }
  const tip = nodes[count - 1];
  if (softTip) {
    ctx.quadraticCurveTo(tip.x + ox, tip.y + oy, _rx[count - 1] + ox, _ry[count - 1] + oy);
  } else {
    ctx.lineTo(tip.x + ox, tip.y + oy);
    ctx.lineTo(_rx[count - 1] + ox, _ry[count - 1] + oy);
  }
  for (let i = count - 2; i >= 1; i--) {
    const mx = (_rx[i] + _rx[i - 1]) * 0.5 + ox;
    const my = (_ry[i] + _ry[i - 1]) * 0.5 + oy;
    ctx.quadraticCurveTo(_rx[i] + ox, _ry[i] + oy, mx, my);
  }
  ctx.lineTo(_rx[0] + ox, _ry[0] + oy);
  ctx.closePath();
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function rgbStr(c, alpha = 1) {
  const r = Math.round(clamp(c[0], 0, 255));
  const g = Math.round(clamp(c[1], 0, 255));
  const b = Math.round(clamp(c[2], 0, 255));
  return alpha < 1 ? `rgba(${r},${g},${b},${alpha})` : `rgb(${r},${g},${b})`;
}

// Subtle cool-snow shadow tint so white hair looks plush and airy instead of grey
function shadeRgb(c, factor) {
  const cool = factor < 1 ? [0.91, 0.95, 1.04] : [1.02, 1.01, 1.0];
  return [
    clamp(c[0] * factor * cool[0], 0, 255),
    clamp(c[1] * factor * cool[1], 0, 255),
    clamp(c[2] * factor * cool[2], 0, 255),
  ];
}

function liftRgb(c, amt) {
  return [
    clamp(lerp(c[0], 255, amt), 0, 255),
    clamp(lerp(c[1], 255, amt), 0, 255),
    clamp(lerp(c[2], 255, amt), 0, 255),
  ];
}

export function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((ch) => ch + ch).join('')
    : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

export class HairEngine {
  constructor() {
    this.hairStyleId = 'classic';
    this.beardStyleId = 'classic';
    this.strands = [];
    this._layers = { back: [], beard: [], mustache: [], hair: [] };

    // Active FX particles
    this.clippings = [];
    this.bubbles = [];
    this.particles = [];
    this.rainbowHue = 0;

    // Physics settled flag so app loop can drop to 30fps during calm idle
    this.isSettled = false;

    this.resetClassic();
  }

  hasActiveFX() {
    return this.clippings.length > 0 || this.bubbles.length > 0 || this.particles.length > 0;
  }

  resetClassic() {
    this.hairStyleId = 'classic';
    this.beardStyleId = 'classic';
    this.strands = [
      ...buildHairPreset('classic', DEFAULT_WHITE),
      ...buildBeardPreset('classic', DEFAULT_WHITE),
    ];
    this._sortStrands();
  }

  setHairStyle(styleId, keepAverageColor = true) {
    const color = keepAverageColor ? this._getZoneAverageColor('hair') : DEFAULT_WHITE;
    this.hairStyleId = styleId;
    const beardOnly = this.strands.filter((s) => s.zone !== 'hair');
    const newHair = buildHairPreset(styleId, color);
    this.strands = [...beardOnly, ...newHair];
    this._sortStrands();
  }

  setBeardStyle(styleId, keepAverageColor = true) {
    const color = keepAverageColor ? this._getZoneAverageColor('beard') : DEFAULT_WHITE;
    this.beardStyleId = styleId;
    const hairOnly = this.strands.filter((s) => s.zone !== 'beard');
    const newBeard = buildBeardPreset(styleId, color);
    this.strands = [...hairOnly, ...newBeard];
    this._sortStrands();
  }

  _getZoneAverageColor(zone) {
    let r = 0, g = 0, b = 0, count = 0;
    for (const s of this.strands) {
      if (s.zone === zone && s.len > 6) {
        const mid = s.colors[2];
        r += mid[0];
        g += mid[1];
        b += mid[2];
        count++;
      }
    }
    if (count === 0) return DEFAULT_WHITE;
    return [r / count, g / count, b / count];
  }

  _sortStrands() {
    this.strands.sort((a, b) => a.zOrder - b.zOrder);
    // Pre-bucket sorted strands by layer to avoid scanning all ~500 strands 12x/frame
    const layers = { back: [], beard: [], mustache: [], hair: [] };
    for (let i = 0; i < this.strands.length; i++) {
      const s = this.strands[i];
      if (s._colorDirty !== false) this._updateStrandColorCache(s);
      const bucket = layers[s.layer];
      if (bucket) bucket.push(s);
    }
    this._layers = layers;
    this.isSettled = false;
  }

  // Recomputes & caches all CSS color strings for a strand ONLY when colors change
  _updateStrandColorCache(s) {
    const c0 = shadeRgb(s.colors[0], s.depthShade);
    const cMid = shadeRgb(s.colors[2], s.depthShade);
    const cTip = shadeRgb(s.colors[SEGMENTS], s.depthShade * 1.03);
    const shadowCol = shadeRgb(cMid, 0.82);
    const sheenCol = liftRgb(cMid, 0.55);
    const baseCol = shadeRgb(s.colors[1], s.depthShade * 0.96);
    const stubBg = shadeRgb(s.colors[0], 0.88);
    const stubCol = shadeRgb(s.colors[0], 0.80);
    const stubHi = shadeRgb(s.colors[0], 0.94);

    s._c0Str = rgbStr(c0);
    s._cMidStr = rgbStr(cMid);
    s._cTipStr = rgbStr(cTip);
    s._cShadowStr = rgbStr(shadowCol, 0.22);
    s._cCreaseStr = rgbStr(shadowCol, 0.14);
    s._cSheenStr = rgbStr(sheenCol, 0.58);
    s._cBaseStr = rgbStr(baseCol, s.layer === 'mustache' ? 0.86 : 0.78);
    s._cStubBgStr = rgbStr(stubBg, 0.32);
    s._cStubColStr = rgbStr(stubCol, 0.88);
    s._cStubHiStr = rgbStr(stubHi, 0.82);

    const sc0 = s.colors[0];
    const sc2 = s.colors[2];
    const scEnd = s.colors[SEGMENTS];
    s._isUniform =
      Math.abs(sc0[0] - scEnd[0]) < 4 &&
      Math.abs(sc0[1] - scEnd[1]) < 4 &&
      Math.abs(sc0[2] - scEnd[2]) < 4 &&
      Math.abs(sc0[0] - sc2[0]) < 4;

    s._colorDirty = false;
  }

  // Re-space all 6 chain nodes proportionally when a strand's length changes
  _enforceChainLengths(s) {
    const segLen = s.len * INV_SEGMENTS;
    s.nodes[0].x = s.ax;
    s.nodes[0].y = s.ay;

    for (let i = 1; i <= SEGMENTS; i++) {
      const prev = s.nodes[i - 1];
      const curr = s.nodes[i];
      let dx = curr.x - prev.x;
      let dy = curr.y - prev.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 0.001) {
        const rd = s.restDirs[i - 1];
        dx = rd.x;
        dy = rd.y;
      } else {
        dx /= d;
        dy /= d;
      }
      curr.x = prev.x + dx * segLen;
      curr.y = prev.y + dy * segLen;
    }
  }

  // Snapshot & Restore for Undo (strips derived color-cache fields & rebuilds cleanly on restore)
  createSnapshot() {
    return {
      hairStyleId: this.hairStyleId,
      beardStyleId: this.beardStyleId,
      strands: this.strands.map((s) => ({
        zone: s.zone,
        layer: s.layer,
        ax: s.ax,
        ay: s.ay,
        len: s.len,
        maxLen: s.maxLen,
        width: s.width,
        baseWidth: s.baseWidth,
        taper: s.taper,
        stiffness: s.stiffness,
        gravity: s.gravity,
        depthShade: s.depthShade,
        zOrder: s.zOrder,
        cutBluntness: s.cutBluntness,
        nodes: s.nodes.map((n) => ({ x: n.x, y: n.y, vx: 0, vy: 0 })),
        restDirs: s.restDirs.map((d) => ({ x: d.x, y: d.y })),
        colors: s.colors.map((c) => [c[0], c[1], c[2]]),
      })),
    };
  }

  restoreSnapshot(snap) {
    this.hairStyleId = snap.hairStyleId;
    this.beardStyleId = snap.beardStyleId;
    this.strands = snap.strands.map((s) => ({
      ...s,
      nodes: s.nodes.map((n) => ({ x: n.x, y: n.y, vx: 0, vy: 0 })),
      restDirs: s.restDirs.map((d) => ({ x: d.x, y: d.y })),
      colors: s.colors.map((c) => [c[0], c[1], c[2]]),
      _colorDirty: true,
    }));
    this._sortStrands();
  }

  // Quick-action: dye entire hair, beard, or both
  dyeZone(zone, rgbOrRainbow) {
    let idx = 0;
    for (const s of this.strands) {
      if (zone !== 'all' && s.zone !== zone) continue;
      if (rgbOrRainbow === 'rainbow') {
        const baseHue = ((s.ax - 250) * 0.95 + idx * 2.1) % 360;
        for (let k = 0; k <= SEGMENTS; k++) {
          const h = (baseHue + k * 24 + 360) % 360;
          s.colors[k] = hslToRgb(h, 0.92, 0.56);
        }
      } else {
        for (let k = 0; k <= SEGMENTS; k++) {
          s.colors[k] = [rgbOrRainbow[0], rgbOrRainbow[1], rgbOrRainbow[2]];
        }
      }
      if (s.len > 6) {
        s.nodes[SEGMENTS].vx += (Math.random() - 0.5) * 45;
      }
      s._colorDirty = true;
      idx++;
    }
    this.isSettled = false;
    const cy = zone === 'hair' ? 290 : zone === 'beard' ? 560 : 440;
    for (let i = 0; i < 24; i++) {
      const col = rgbOrRainbow === 'rainbow'
        ? hslToRgb(Math.random() * 360, 0.95, 0.6)
        : rgbOrRainbow;
      this.spawnSparkle(450 + (Math.random() - 0.5) * 280, cy + (Math.random() - 0.5) * 140, col);
    }
  }

  // Quick-action: grow hair or beard smoothly — flops naturally downward & gets bushier as it grows!
  growZone(zone, amount = 50) {
    for (const s of this.strands) {
      if (zone !== 'all' && s.zone !== zone) continue;
      const wasZero = s.len < 2;
      const boost = s.layer === 'mustache' ? amount * 0.42 : amount;
      s.len = Math.min(s.maxLen, s.len + boost * (0.78 + Math.random() * 0.42));
      s.cutBluntness = Math.max(0, s.cutBluntness - 0.5);
      // Make growing hair bushier & fuller, and let longer locks flop gracefully downward under gravity!
      this._applyBushyGrowthFlop(s, 0.24);
      if (wasZero) {
        this._resetNodesToRest(s);
      } else {
        this._enforceChainLengths(s);
      }
    }
    const cy = zone === 'hair' ? 290 : 570;
    for (let i = 0; i < 22; i++) {
      this.spawnSparkle(450 + (Math.random() - 0.5) * 280, cy + (Math.random() - 0.5) * 140, [74, 222, 128]);
    }
    this.isSettled = false;
  }

  // As hair grows longer via Magic Grow, widen it softly (bushier!) and bend outer segments downward so it flops naturally instead of sticking out horizontally!
  _applyBushyGrowthFlop(s, droopStrength = 0.08) {
    const baseW = s.baseWidth || s.width;
    const growthRatio = clamp((s.len - 50) / 170, 0, 1);
    // Swells bushier up to ~1.45x base width as hair grows lush and long!
    s.width = lerp(baseW, Math.min(34, baseW * 1.48), growthRatio);

    if (s.len > 62) {
      const side = s.ax < 450 ? -1 : 1;
      for (let k = 0; k < SEGMENTS; k++) {
        // Keep root (k=0) slightly lofty/bushy outward, then bend mid & outer segments downward into a cascading flop!
        const frac = k / (SEGMENTS - 1);
        const targetX = side * lerp(0.55, 0.16, frac);
        const targetY = lerp(0.35, 0.98, frac);
        const tLen = Math.hypot(targetX, targetY) || 1;
        const blend = droopStrength * (0.25 + frac * 0.85) * (0.35 + growthRatio * 0.65);

        const rd = s.restDirs[k];
        rd.x = lerp(rd.x, targetX / tLen, blend);
        rd.y = lerp(rd.y, targetY / tLen, blend);
        const nLen = Math.hypot(rd.x, rd.y) || 1;
        rd.x /= nLen;
        rd.y /= nLen;
      }
      // Make longer grown hair slightly softer & heavier so it drapes naturally
      s.gravity = Math.max(s.gravity, 0.34 + growthRatio * 0.38);
      s.stiffness = Math.min(s.stiffness, 0.36 - growthRatio * 0.12);
    }
  }

  _resetNodesToRest(s) {
    const segLen = s.len / SEGMENTS;
    s.nodes[0].x = s.ax;
    s.nodes[0].y = s.ay;
    for (let i = 1; i <= SEGMENTS; i++) {
      const prev = s.nodes[i - 1];
      const rd = s.restDirs[i - 1];
      s.nodes[i].x = prev.x + rd.x * segLen;
      s.nodes[i].y = prev.y + rd.y * segLen;
      s.nodes[i].vx = 0;
      s.nodes[i].vy = 0;
    }
  }

  // Apply active interactive tool at (x, y) with movement delta (dx, dy)
  applyTool(tool, x, y, dx, dy, radius, colorOpt, offsetY = 0, dryerStrength = 'medium') {
    let affected = 0;
    const r2 = radius * radius;
    const localY = y - offsetY; // strand nodes live in un-offset Santa space

    if (tool === 'scissors') {
      for (const s of this.strands) {
        if (s.len <= 8) continue;
        // Find the earliest node along the chain intersected by the scissor blades
        let cutIdx = -1;
        for (let k = 1; k <= SEGMENTS; k++) {
          const n = s.nodes[k];
          const d2 = (n.x - x) ** 2 + (n.y - localY) ** 2;
          if (d2 < r2) {
            cutIdx = k;
            break;
          }
        }
        if (cutIdx > 0) {
          // Scissors snip to a short styled scissor-crop (min 28px), distinct from Trimmers (12px stubble) and Razor (0px bare skin)!
          const minScissorLen = s.layer === 'mustache' ? 22 : 28;
          if (s.len <= minScissorLen + 1) continue;
          const keepFrac = Math.max(0.14, (cutIdx - 0.35) / SEGMENTS);
          const newLen = Math.max(minScissorLen, s.len * keepFrac);
          const cutAmount = s.len - newLen;
          if (cutAmount > 4) {
            // Spawn a tapered falling hair lock matching the exact cut segment!
            const cutNode = s.nodes[cutIdx];
            const prevNode = s.nodes[cutIdx - 1];
            const ang = Math.atan2(cutNode.y - prevNode.y, cutNode.x - prevNode.x);
            this._spawnClipping(
              cutNode.x,
              cutNode.y + offsetY,
              cutAmount,
              s.width * (1 - keepFrac * 0.55),
              ang,
              s.colors[cutIdx]
            );
            // Resample remaining nodes smoothly onto the shortened curve
            s.len = newLen;
            s.cutBluntness = 0.7; // freshly snipped feathered edge
            this._enforceChainLengths(s);
            s.nodes[SEGMENTS].vx += (Math.random() - 0.5) * 65;
            affected++;
          }
        }
      }
      return { affected: affected > 0, count: affected };
    }

    if (tool === 'trimmer') {
      const stubbleTarget = 12;
      for (const s of this.strands) {
        if (s.len <= stubbleTarget + 1) continue;
        let hit = false;
        for (let k = 0; k <= SEGMENTS; k++) {
          const n = s.nodes[k];
          if ((n.x - x) ** 2 + (n.y - localY) ** 2 < r2) {
            hit = true;
            break;
          }
        }
        if (hit) {
          const prevLen = s.len;
          s.len = Math.max(stubbleTarget, s.len - 20);
          s.cutBluntness = 0.4;
          this._enforceChainLengths(s);
          s.nodes[SEGMENTS].vx += (Math.random() - 0.5) * 90;
          s.nodes[SEGMENTS].vy += (Math.random() - 0.5) * 90;
          if (prevLen - s.len > 4 && Math.random() < 0.45) {
            this._spawnClipping(
              x + (Math.random() - 0.5) * radius,
              y + (Math.random() - 0.5) * radius,
              8 + Math.random() * 10,
              s.width * 0.36,
              Math.random() * Math.PI * 2,
              s.colors[2],
              true
            );
          }
          affected++;
        }
      }
      return { affected: affected > 0, count: affected };
    }

    if (tool === 'razor') {
      if (Math.random() < 0.8) {
        for (let i = 0; i < 2; i++) {
          this.bubbles.push({
            x: x + (Math.random() - 0.5) * radius * 1.1,
            y: y + (Math.random() - 0.5) * radius * 0.9,
            r: 5 + Math.random() * 10,
            maxR: 11 + Math.random() * 12,
            life: 0.7 + Math.random() * 0.6,
            maxLife: 1.3,
            vx: (Math.random() - 0.5) * 16,
            vy: -12 - Math.random() * 15,
          });
        }
      }
      for (const s of this.strands) {
        if (s.len <= 0) continue;
        const rootHit = (s.ax - x) ** 2 + (s.ay - localY) ** 2 < r2 * 1.15;
        const midNode = s.nodes[2];
        const midHit = (midNode.x - x) ** 2 + (midNode.y - localY) ** 2 < r2 * 0.95;
        if (rootHit || midHit) {
          if (s.len > 14 && Math.random() < 0.3) {
            this._spawnClipping(
              midNode.x,
              midNode.y + offsetY,
              Math.min(22, s.len * 0.4),
              s.width * 0.42,
              Math.random() * Math.PI * 2,
              s.colors[2],
              true
            );
          }
          s.len = 0;
          affected++;
        }
      }
      return { affected: affected > 0, count: affected };
    }

    if (tool === 'grow') {
      if (Math.random() < 0.85) {
        for (let i = 0; i < 2; i++) {
          const c = Math.random() < 0.55 ? [74, 222, 128] : [250, 204, 21];
          this.spawnSparkle(
            x + (Math.random() - 0.5) * radius * 1.35,
            y + (Math.random() - 0.5) * radius * 1.35,
            c
          );
        }
      }
      for (const s of this.strands) {
        const tip = s.len > 6 ? s.nodes[SEGMENTS] : s.nodes[0];
        const rootHit = (s.ax - x) ** 2 + (s.ay - localY) ** 2 < r2 * 1.35;
        const tipHit = (tip.x - x) ** 2 + (tip.y - localY) ** 2 < r2 * 1.15;
        if ((rootHit || tipHit) && s.len < s.maxLen) {
          const wasZero = s.len < 2;
          const step = s.layer === 'mustache' ? 4.8 : 8.6;
          s.len = Math.min(s.maxLen, s.len + step * (0.72 + Math.random() * 0.55));
          s.cutBluntness = Math.max(0, s.cutBluntness - 0.08);
          this._applyBushyGrowthFlop(s, 0.09);
          if (wasZero) {
            this._resetNodesToRest(s);
          } else {
            this._enforceChainLengths(s);
          }
          affected++;
        }
      }
      return { affected: affected > 0, count: affected };
    }

    if (tool === 'color') {
      this.rainbowHue = (this.rainbowHue + 4.2) % 360;
      const targetRgb = colorOpt.rainbow
        ? hslToRgb(this.rainbowHue, 0.94, 0.56)
        : colorOpt.rgb;

      for (let i = 0; i < 3; i++) {
        this.particles.push({
          kind: 'mist',
          x: x + (Math.random() - 0.5) * radius * 1.2,
          y: y + (Math.random() - 0.5) * radius * 1.2,
          vx: (Math.random() - 0.5) * 38,
          vy: (Math.random() - 0.5) * 38,
          r: 4 + Math.random() * 8,
          color: targetRgb,
          life: 0.34 + Math.random() * 0.24,
          maxLife: 0.58,
        });
      }

      for (const s of this.strands) {
        if (s.len <= 2) continue;
        let hit = false;
        for (let k = 0; k <= SEGMENTS; k++) {
          const n = s.nodes[k];
          const d2 = (n.x - x) ** 2 + (n.y - localY) ** 2;
          if (d2 < r2 * 1.2) {
            const strength = clamp(1 - Math.sqrt(d2) / (radius * 1.15), 0.28, 0.78);
            s.colors[k][0] = lerp(s.colors[k][0], targetRgb[0], strength);
            s.colors[k][1] = lerp(s.colors[k][1], targetRgb[1], strength);
            s.colors[k][2] = lerp(s.colors[k][2], targetRgb[2], strength);
            hit = true;
          }
        }
        if (hit) {
          s._colorDirty = true;
          affected++;
        }
      }
      return { affected: affected > 0, count: affected };
    }

    if (tool === 'dryer') {
      const profile = DRYER_PROFILES[dryerStrength] || DRYER_PROFILES.medium;
      // Fan-like blow dryer: ALWAYS aims from where it is clicked/held toward Santa's face center (450, 445)!
      const toFaceX = 450 - x;
      const toFaceY = 445 - localY;
      const distToFace = Math.sqrt(toFaceX * toFaceX + toFaceY * toFaceY);
      let windAngle;
      if (distToFace > 24) {
        windAngle = Math.atan2(toFaceY, toFaceX);
      } else {
        const moveMag = Math.hypot(dx, dy);
        windAngle = moveMag > 1.5 ? Math.atan2(dy, dx) : -Math.PI * 0.5;
      }
      const wx = Math.cos(windAngle);
      const wy = Math.sin(windAngle);
      const px = -wy;
      const py = wx;

      if (Math.random() < profile.windChance) {
        for (let p = 0; p < profile.windCount; p++) {
          const lateral = (Math.random() - 0.5) * radius * 0.85;
          const forward = 18 + Math.random() * 28;
          const spd = profile.windSpeed + Math.random() * 115;
          this.particles.push({
            kind: 'wind',
            x: x + wx * forward + px * lateral,
            y: y + wy * forward + py * lateral,
            vx: wx * spd,
            vy: wy * spd,
            r: profile.streakBase + Math.random() * 20,
            angle: windAngle,
            life: dryerStrength === 'high' ? 0.34 : 0.27,
            maxLife: dryerStrength === 'high' ? 0.34 : 0.27,
          });
        }
      }

      // Directional fan stream cone extending forward from nozzle (x, localY) toward Santa's face!
      const coneRange = profile.range + radius * 1.4;
      const maxSpread = profile.coneSpread + radius * 0.9;
      const forceScale = 450 * profile.forceMul;
      const styleScale = 0.065 * profile.styleMul;
      const jitter = profile.jitter;

      for (const s of this.strands) {
        if (s.len <= 14) continue;
        let hit = false;
        for (let k = 1; k <= SEGMENTS; k++) {
          const n = s.nodes[k];
          const relX = n.x - x;
          const relY = n.y - localY;
          const along = relX * wx + relY * wy;
          if (along < -radius * 0.85 || along > coneRange) continue;

          const perp = Math.abs(relX * px + relY * py);
          const tAlong = clamp((along + radius * 0.85) / (coneRange + radius * 0.85), 0, 1);
          const allowedHalfW = radius * 0.95 + tAlong * maxSpread;
          if (perp < allowedHalfW) {
            const radialFalloff = 1 - perp / allowedHalfW;
            const distFalloff = 1 - Math.max(0, along) / coneRange * 0.52;
            const factor = radialFalloff * distFalloff * (k / SEGMENTS);
            n.vx += wx * factor * forceScale + (Math.random() - 0.5) * jitter * radialFalloff;
            n.vy += wy * factor * forceScale + (Math.random() - 0.5) * jitter * radialFalloff;

            const rd = s.restDirs[k - 1];
            rd.x = lerp(rd.x, wx, factor * styleScale);
            rd.y = lerp(rd.y, wy, factor * styleScale);
            const rLen = Math.sqrt(rd.x * rd.x + rd.y * rd.y) || 1;
            rd.x /= rLen;
            rd.y /= rLen;
            hit = true;
          }
        }
        if (hit) {
          affected++;
        }
      }
      if (affected > 0) this.isSettled = false;
      return { affected: affected > 0, count: affected };
    }

    return { affected: false, count: 0 };
  }

  _spawnClipping(x, y, len, width, angle, color, tiny = false) {
    if (this.clippings.length > 150) this.clippings.shift();
    this.clippings.push({
      x,
      y,
      len: clamp(len, 8, 85),
      width: clamp(width, 3.5, 16),
      angle,
      vAngle: (Math.random() - 0.5) * (tiny ? 12 : 6),
      vx: (Math.random() - 0.5) * (tiny ? 140 : 70),
      vy: tiny ? -45 - Math.random() * 60 : -15 + Math.random() * 25,
      colorStr: rgbStr(color),
      life: tiny ? 1.0 : 2.0,
      maxLife: tiny ? 1.0 : 2.0,
    });
  }

  spawnSparkle(x, y, color = [250, 204, 21]) {
    if (this.particles.length > 260) this.particles.shift();
    this.particles.push({
      kind: 'sparkle',
      x,
      y,
      vx: (Math.random() - 0.5) * 75,
      vy: -25 - Math.random() * 65,
      r: 5 + Math.random() * 7,
      colorStr: rgbStr(color),
      life: 0.55 + Math.random() * 0.35,
      maxLife: 0.9,
      rot: Math.random() * Math.PI,
    });
  }

  // Huge joyful confetti & star explosion for Surprise Santa!
  spawnConfettiBurst(cx = 450, cy = 410, count = 72) {
    const palette = [
      'rgb(239,68,68)',
      'rgb(250,204,21)',
      'rgb(34,197,94)',
      'rgb(56,189,248)',
      'rgb(236,72,153)',
      'rgb(168,85,247)',
      'rgb(255,255,255)',
    ];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * PI2;
      const spd = 160 + Math.random() * 340;
      const colStr = palette[i % palette.length];
      if (i % 4 === 0) {
        this.particles.push({
          kind: 'sparkle',
          x: cx + (Math.random() - 0.5) * 80,
          y: cy + (Math.random() - 0.5) * 80,
          vx: Math.cos(ang) * spd * 0.75,
          vy: Math.sin(ang) * spd * 0.75 - 120,
          r: 8 + Math.random() * 9,
          colorStr: 'rgb(250,204,21)',
          life: 1.0 + Math.random() * 0.5,
          maxLife: 1.5,
          rot: Math.random() * Math.PI,
        });
      } else {
        this.particles.push({
          kind: 'confetti',
          x: cx + (Math.random() - 0.5) * 70,
          y: cy + (Math.random() - 0.5) * 70,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 180,
          w: 9 + Math.random() * 9,
          h: 6 + Math.random() * 6,
          colorStr: colStr,
          life: 1.3 + Math.random() * 0.85,
          maxLife: 2.15,
          rot: Math.random() * PI2,
          vRot: (Math.random() - 0.5) * 14,
        });
      }
    }
  }

  // Smooth multi-segment chain simulation with live scene physics (Blizzard wind, Space zero-G, Disco bounce!)
  update(dt, time, sceneId = 'salon') {
    const damp = Math.pow(sceneId === 'space' ? 0.14 : 0.06, dt);
    const isSpace = sceneId === 'space';

    // Scene environmental forces
    let sceneWindX = 0;
    let sceneWindY = 0;
    let gravMul = 1;
    let stiffMul = 1;

    if (sceneId === 'blizzard') {
      // Fierce gusting Arctic gale whipping Santa's hair and beard sideways!
      sceneWindX = 270 + Math.sin(time * 4.1) * 115 + Math.cos(time * 7.3) * 45;
      sceneWindY = -30 + Math.sin(time * 5.8) * 38;
      stiffMul = 0.62;
    } else if (isSpace) {
      // Weightless zero gravity — hair & beard gently billow upward and outward!
      gravMul = -0.35;
      stiffMul = 0.45;
      sceneWindY = -55 + Math.sin(time * 2.1) * 28;
    } else if (sceneId === 'disco') {
      // Funky disco beat bounce!
      sceneWindX = Math.cos(time * 5.6) * 58;
      sceneWindY = Math.sin(time * 11.2) * 72;
    } else if (sceneId === 'beach') {
      // Warm gentle tropical island breeze
      sceneWindX = 62 + Math.sin(time * 2.2) * 26;
      sceneWindY = -12 + Math.cos(time * 3.0) * 12;
    }

    const strands = this.strands;
    const strandLen = strands.length;
    const timeBreeze = time * 1.7;
    const invDtSq = dt > 0.0001 ? 1 / (dt * dt) : 3600;
    let maxGlobalTipSpeedSq = 0;

    for (let si = 0; si < strandLen; si++) {
      const s = strands[si];
      if (s.len <= 1.5) continue;
      const segLen = s.len * INV_SEGMENTS;
      const nodes = s.nodes;
      nodes[0].x = s.ax;
      nodes[0].y = s.ay;

      // Short stubble stays crisp & rigid
      if (s.len <= 16) {
        this._resetNodesToRest(s);
        continue;
      }

      const tipNode = nodes[SEGMENTS];
      const prevTipX = tipNode.x;
      const prevTipY = tipNode.y;

      // 1. Apply rest-curve spring + length-weighted gravity + scene environment wind/zero-G!
      const breeze = Math.sin(timeBreeze + s.ax * 0.012 + s.ay * 0.008) * 14;
      const longWeight = clamp((s.len - 68) / 145, 0, 1);
      const effGravity = (s.gravity + longWeight * 0.52) * gravMul;
      const effStiff = Math.max(0.10, s.stiffness * (1 - longWeight * 0.42) * stiffMul);
      const spaceOutX = isSpace ? (s.ax < 450 ? -36 : 36) : 0;
      const baseWindX = breeze + sceneWindX + spaceOutX;
      const baseGravY = effGravity * (115 + longWeight * 165) + sceneWindY;
      const baseSpring = 16 + effStiff * 50;
      const restDirs = s.restDirs;

      let restX = s.ax;
      let restY = s.ay;

      for (let i = 1; i <= SEGMENTS; i++) {
        const rd = restDirs[i - 1];
        restX += rd.x * segLen;
        restY += rd.y * segLen;

        const n = nodes[i];
        const frac = i * INV_SEGMENTS;
        const kSpring = baseSpring * (1.18 - frac * 0.55);
        const axForce = (restX - n.x) * kSpring + baseWindX * frac;
        const ayForce = (restY - n.y) * kSpring + baseGravY * frac;

        const vx = (n.vx + axForce * dt) * damp;
        const vy = (n.vy + ayForce * dt) * damp;
        n.vx = vx;
        n.vy = vy;
        n.x += vx * dt;
        n.y += vy * dt;
      }

      // 2. Enforce exact segment length constraints (2 passes when actively moving; 1 pass when calm/settled!)
      const passes = s._lastTipSpeedSq > 100 ? 2 : 1;
      for (let iter = 0; iter < passes; iter++) {
        nodes[0].x = s.ax;
        nodes[0].y = s.ay;
        for (let i = 1; i <= SEGMENTS; i++) {
          const prev = nodes[i - 1];
          const curr = nodes[i];
          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 0.001;
          const invD = segLen / d;
          curr.x = prev.x + dx * invD;
          curr.y = prev.y + dy * invD;
        }
      }

      // Measure actual post-constraint visual tip velocity (ignores steady-state gravity fought by length constraint!)
      const tdx = tipNode.x - prevTipX;
      const tdy = tipNode.y - prevTipY;
      const tipSpeedSq = (tdx * tdx + tdy * tdy) * invDtSq;
      s._lastTipSpeedSq = tipSpeedSq;
      if (tipSpeedSq > maxGlobalTipSpeedSq) maxGlobalTipSpeedSq = tipSpeedSq;
    }

    // Calm ambient sway is < ~12 px/s (144 px^2/s^2); active cutting/blowing/wind is 50-500+ px/s
    this.isSettled = maxGlobalTipSpeedSq < 225 && !this.hasActiveFX();

    // Update falling snipped hair locks
    for (let i = this.clippings.length - 1; i >= 0; i--) {
      const c = this.clippings[i];
      c.vy += 430 * dt;
      c.vx *= 0.99;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.angle += c.vAngle * dt;
      c.life -= dt;
      if (c.life <= 0 || c.y > 960) this.clippings.splice(i, 1);
    }

    // Update shaving foam bubbles
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.r = Math.min(b.maxR, b.r + 16 * dt);
      b.life -= dt;
      if (b.life <= 0) this.bubbles.splice(i, 1);
    }

    // Update mist, sparkles, confetti, wind streaks
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      if (p.kind === 'confetti') {
        p.vy += 380 * dt;
        p.vx *= 0.985;
        p.rot += p.vRot * dt;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.kind === 'sparkle') p.rot += 3.5 * dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  // Render a hair/beard layer as lush fluffy under-volume + plump gracefully-tapered locks!
  drawLayer(ctx, layerName, offsetY = 0) {
    const layerStrands = this._layers[layerName];
    if (!layerStrands || layerStrands.length === 0) return;

    const count = layerStrands.length;
    const isMustache = layerName === 'mustache';

    ctx.save();
    if (offsetY !== 0) ctx.translate(0, offsetY);

    // Pass A0: Dense velvety buzz-shadow under-layer for trimmed stubble (batched by color!)
    let curStubBg = null;
    let stubBgOpen = false;
    for (let i = 0; i < count; i++) {
      const s = layerStrands[i];
      if (s.len <= 1.5 || s.len > 18) continue;
      if (s._colorDirty !== false) this._updateStrandColorCache(s);
      if (s._cStubBgStr !== curStubBg) {
        if (stubBgOpen) ctx.fill();
        ctx.fillStyle = s._cStubBgStr;
        ctx.beginPath();
        curStubBg = s._cStubBgStr;
        stubBgOpen = true;
      }
      const r = Math.max(11, s.width * 0.68);
      ctx.moveTo(s.ax + r, s.ay);
      ctx.arc(s.ax, s.ay, r, 0, PI2);
    }
    if (stubBgOpen) ctx.fill();

    // Pass A: Plush fluffy under-cushion along the upper-mid body of base locks (batched by color!)
    // Creates cozy, full, cloud-soft volume with zero thin/stringy gaps while cutting ~300 draw calls to ~8!
    let curBaseStyle = null;
    let basePathOpen = false;
    for (let i = 0; i < count; i++) {
      const s = layerStrands[i];
      if (s.len <= 18) continue;
      if (s.width < 13 && !isMustache) continue;
      if (s._colorDirty !== false) this._updateStrandColorCache(s);

      if (s._cBaseStr !== curBaseStyle) {
        if (basePathOpen) ctx.fill();
        ctx.fillStyle = s._cBaseStr;
        ctx.beginPath();
        curBaseStyle = s._cBaseStr;
        basePathOpen = true;
      }

      const nodes = s.nodes;
      const n0 = nodes[0];
      const n1 = nodes[1];
      const r0 = s.width * 0.78;
      const r1 = s.width * 0.74;
      ctx.moveTo(n0.x + r0, n0.y);
      ctx.arc(n0.x, n0.y, r0, 0, PI2);
      ctx.moveTo(n1.x + r1, n1.y);
      ctx.arc(n1.x, n1.y, r1, 0, PI2);
      if (s.len > 36) {
        const n2 = nodes[2];
        const r2 = s.width * 0.62;
        ctx.moveTo(n2.x + r2, n2.y);
        ctx.arc(n2.x, n2.y, r2, 0, PI2);
      }
    }
    if (basePathOpen) ctx.fill();

    // Pass B: Individual Lush Tapered Hair Locks (and batched multi-bristle stubble clusters!)
    ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const s = layerStrands[i];
      if (s.len <= 1.5) continue;
      if (s._colorDirty !== false) this._updateStrandColorCache(s);

      // 1. Dense Barbershop Buzz Stubble (6 bristles batched into 2 stroke calls instead of 6!)
      if (s.len <= 18) {
        const rd = s.restDirs[0];
        const baseAng = Math.atan2(rd.y, rd.x);
        const bristleLen = clamp(s.len * 0.58, 4.5, 9.5);
        const spread = Math.max(9, s.width * 0.56);
        const baseSeed = s.ax * 13.7 + s.ay * 7.3;

        ctx.lineWidth = 2.6;

        // Even bristles (0, 2, 4)
        ctx.strokeStyle = s._cStubColStr;
        ctx.beginPath();
        for (let b = 0; b < 6; b += 2) {
          const seed = baseSeed + b * 29.1;
          const bx = s.ax + Math.sin(seed) * spread;
          const by = s.ay + Math.cos(seed * 1.37) * spread;
          const ang = baseAng + Math.sin(seed * 2.1) * 0.45;
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(ang) * bristleLen, by + Math.sin(ang) * bristleLen);
        }
        ctx.stroke();

        // Odd bristles (1, 3, 5)
        ctx.strokeStyle = s._cStubHiStr;
        ctx.beginPath();
        for (let b = 1; b < 6; b += 2) {
          const seed = baseSeed + b * 29.1;
          const bx = s.ax + Math.sin(seed) * spread;
          const by = s.ay + Math.cos(seed * 1.37) * spread;
          const ang = baseAng + Math.sin(seed * 2.1) * 0.45;
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(ang) * bristleLen, by + Math.sin(ang) * bristleLen);
        }
        ctx.stroke();
        continue;
      }

      this._drawTaperedStrand(ctx, s);
    }

    ctx.restore();
  }

  // Builds and fills a plump, fluffy, gracefully tapered hair lock along the 6 chain nodes!
  // Zero heap allocations (reuses module scratch buffers & precomputed profile LUT + cached CSS colors)
  _drawTaperedStrand(ctx, s) {
    const nodes = s.nodes;
    const count = NODE_COUNT; // 6
    const halfBase = s.width * 0.62;
    const tipRatio = clamp(s.taper + s.cutBluntness * 0.22, 0.04, 0.32);
    const invTipRatio = 1 - tipRatio;

    for (let i = 0; i < count; i++) {
      const prev = nodes[i > 0 ? i - 1 : 0];
      const next = nodes[i < count - 1 ? i + 1 : count - 1];
      let tx = next.x - prev.x;
      let ty = next.y - prev.y;
      const tLen = Math.sqrt(tx * tx + ty * ty) || 1;
      tx /= tLen;
      ty /= tLen;
      const nx = -ty;
      const ny = tx;

      const w = i === 0
        ? halfBase * 0.96
        : halfBase * (_PROF_BODY[i] * invTipRatio + tipRatio * _PROF_TIP[i]);

      const ni = nodes[i];
      _lx[i] = ni.x + nx * w;
      _ly[i] = ni.y + ny * w;
      _rx[i] = ni.x - nx * w;
      _ry[i] = ni.y - ny * w;
    }

    const softTip = s.layer === 'mustache' && s.taper >= 0.18;
    const isFrontLayer = s.layer !== 'back' && s.zOrder >= 10;

    // 1. Soft airy shadow beneath visible front/mid locks for plush 3D layering
    // (Skipped on hidden back/deep-under layers where upper locks cover it anyway!)
    if (isFrontLayer) {
      ctx.fillStyle = s._cShadowStr;
      _traceRibbon(ctx, nodes, count, softTip, 1.6, 2.8);
      ctx.fill();
    }

    // 2. Main hair lock fill
    if (s._isUniform) {
      ctx.fillStyle = s._cMidStr;
    } else {
      const grad = ctx.createLinearGradient(nodes[0].x, nodes[0].y, nodes[count - 1].x, nodes[count - 1].y);
      grad.addColorStop(0, s._c0Str);
      grad.addColorStop(0.5, s._cMidStr);
      grad.addColorStop(1, s._cTipStr);
      ctx.fillStyle = grad;
    }
    _traceRibbon(ctx, nodes, count, softTip, 0, 0);
    ctx.fill();

    // 3. Soft silky highlight ribbon & gentle contour crease (keeps hair fluffy, never stringy!)
    if (s.width >= 11) {
      ctx.strokeStyle = s._cSheenStr;
      ctx.lineWidth = Math.max(1.8, s.width * 0.14);
      ctx.beginPath();
      const n0 = nodes[0];
      ctx.moveTo(n0.x + (_lx[0] - n0.x) * 0.34, n0.y + (_ly[0] - n0.y) * 0.34);
      for (let i = 1; i < count - 1; i++) {
        const ni = nodes[i];
        const ni1 = nodes[i + 1];
        const px = ni.x + (_lx[i] - ni.x) * 0.34;
        const py = ni.y + (_ly[i] - ni.y) * 0.34;
        const nx = ni1.x + (_lx[i + 1] - ni1.x) * 0.34;
        const ny = ni1.y + (_ly[i + 1] - ni1.y) * 0.34;
        ctx.quadraticCurveTo(px, py, (px + nx) * 0.5, (py + ny) * 0.5);
      }
      ctx.stroke();

      // Subtle opposite-edge contour crease on frontmost visible locks
      if (isFrontLayer && s.zOrder >= 20) {
        ctx.strokeStyle = s._cCreaseStr;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(_rx[0], _ry[0]);
        for (let i = 1; i < count - 1; i++) {
          ctx.quadraticCurveTo(_rx[i], _ry[i], (_rx[i] + _rx[i + 1]) * 0.5, (_ry[i] + _ry[i + 1]) * 0.5);
        }
        ctx.stroke();
      }
    }
  }

  // Render active visual FX (falling tapered hair clippings, shaving bubbles, sparkles, mist, wind)
  drawEffects(ctx) {
    if (this.clippings.length === 0 && this.bubbles.length === 0 && this.particles.length === 0) return;

    ctx.save();

    // 1. Falling snipped tapered hair locks!
    for (let i = 0; i < this.clippings.length; i++) {
      const c = this.clippings[i];
      const alpha = clamp(c.life / (c.maxLife * 0.45), 0, 1);
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.globalAlpha = alpha;

      const halfL = c.len * 0.5;
      const halfW = c.width * 0.5;
      ctx.fillStyle = c.colorStr;
      ctx.beginPath();
      ctx.moveTo(-halfL, -halfW * 0.7);
      ctx.quadraticCurveTo(0, -halfW, halfL, 0);
      ctx.quadraticCurveTo(0, halfW, -halfL, halfW * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2. Shaving foam bubbles
    for (let i = 0; i < this.bubbles.length; i++) {
      const b = this.bubbles[i];
      const alpha = clamp(b.life / 0.35, 0, 0.92);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, PI2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.beginPath();
      ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, PI2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Spray mist, magic sparkles & blow dryer wind
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const alpha = clamp(p.life / p.maxLife, 0, 1);
      ctx.save();
      if (p.kind === 'mist') {
        ctx.fillStyle = rgbStr(p.color, alpha * 0.65);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, PI2);
        ctx.fill();
      } else if (p.kind === 'sparkle') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.colorStr;
        ctx.beginPath();
        const r = p.r;
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
        ctx.quadraticCurveTo(0, 0, -r, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r);
        ctx.fill();
      } else if (p.kind === 'confetti') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = clamp(alpha * 1.4, 0, 1);
        ctx.fillStyle = p.colorStr;
        const flip = Math.cos(p.rot * 1.7);
        ctx.fillRect(-p.w * 0.5, -p.h * 0.5 * flip, p.w, Math.max(2, Math.abs(p.h * flip)));
      } else if (p.kind === 'wind') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = alpha * 0.72;
        ctx.strokeStyle = 'rgb(224,242,254)';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-p.r, 0);
        ctx.lineTo(p.r, 0);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  }
}
