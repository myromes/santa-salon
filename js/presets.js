// Sculpted Hairstyle & Beard Style Presets — cohesive silhouettes with multi-segment curves & tapered locks

import { SANTA_GEO } from './santa.js';

export const HAIR_STYLES = [
  { id: 'classic', name: 'Classic Santa', emoji: '🎅' },
  { id: 'spiky', name: 'Spiky Punk', emoji: '⚡' },
  { id: 'afro', name: 'Curly Puff', emoji: '☁️' },
  { id: 'pompadour', name: 'Surf Wave', emoji: '🌊' },
  { id: 'buns', name: 'Space Puffs', emoji: '🎀' },
  { id: 'mohawk', name: 'Mohawk', emoji: '🎸' },
  { id: 'wizard', name: 'Long Locks', emoji: '🧙' },
  { id: 'dapper', name: 'Slick & Neat', emoji: '🎩' },
];

export const BEARD_STYLES = [
  { id: 'classic', name: 'Classic Jolly', emoji: '🎅' },
  { id: 'wizard', name: 'Wizard Long', emoji: '🧙' },
  { id: 'tree', name: 'Xmas Tree', emoji: '🎄' },
  { id: 'handlebar', name: 'Handlebar', emoji: '🧐' },
  { id: 'chops', name: 'Mutton Chops', emoji: '🦁' },
  { id: 'viking', name: 'Pointy Elf', emoji: '⚔️' },
  { id: 'cloud', name: 'Curly Beard', emoji: '☁️' },
  { id: 'shaven', name: 'Clean Shaven', emoji: '✨' },
];

export const SEGMENTS = 5; // 5 connected physics segments (6 nodes) per strand
export const DEFAULT_WHITE = [247, 250, 255];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Creates a multi-segment tapered strand initialized cleanly along its natural sculpted curve
function makeStrand(opts) {
  const c = opts.color || DEFAULT_WHITE;
  const len = Math.max(0, opts.len);
  const segLen = len / SEGMENTS;
  const baseAngle = opts.angle;
  const curve = opts.curve ?? 0;         // total gentle bend along the strand (radians)
  const waveAmp = opts.waveAmp ?? 0;     // sinusoidal S-wave or ringlet wiggle
  const waveFreq = opts.waveFreq ?? 1.5;
  const wavePhase = opts.wavePhase ?? 0;

  // Build rest directions & initial node coordinates along the sculpted curve
  const nodes = [];
  const restDirs = []; // unit rest direction per segment
  let x = opts.ax;
  let y = opts.ay;
  nodes.push({ x, y, vx: 0, vy: 0 });

  for (let i = 0; i < SEGMENTS; i++) {
    const frac = (i + 0.5) / SEGMENTS;
    const segAngle = baseAngle + curve * frac + Math.sin(frac * Math.PI * waveFreq + wavePhase) * waveAmp;
    const dx = Math.cos(segAngle);
    const dy = Math.sin(segAngle);
    restDirs.push({ x: dx, y: dy });
    x += dx * segLen;
    y += dy * segLen;
    nodes.push({ x, y, vx: 0, vy: 0 });
  }

  // Per-node colors (6 stops) for ultra-smooth spray dyeing & ombre!
  const colors = Array.from({ length: SEGMENTS + 1 }, () => [c[0], c[1], c[2]]);

  const baseW = opts.width ?? 15;
  return {
    zone: opts.zone,         // 'hair' | 'beard'
    layer: opts.layer,       // 'back' | 'hair' | 'beard' | 'mustache'
    ax: opts.ax,
    ay: opts.ay,
    len,
    maxLen: opts.maxLen ?? 270,
    width: baseW,            // root width (can grow bushier with Magic Grow!)
    baseWidth: baseW,
    taper: opts.taper ?? 0.08, // tip ratio (0.06 = sharp wispy tip, 0.35 = blunt scissor cut)
    stiffness: opts.stiffness ?? 0.28, // how strongly strand holds its styled shape vs gravity
    gravity: opts.gravity ?? 0.32,     // natural downward drape
    depthShade: opts.depthShade ?? 1.0, // subtle layering depth (back = ~0.86, front = 1.02)
    zOrder: opts.zOrder ?? 0,
    nodes,
    restDirs,
    colors,
    cutBluntness: 0, // increases briefly when cut with scissors for realistic snipped edge
  };
}

export function buildHairPreset(styleId, color = DEFAULT_WHITE) {
  const rand = mulberry32(styleId.split('').reduce((s, ch) => s * 31 + ch.charCodeAt(0), 2026));
  const { cx, headY, headRx, headRy } = SANTA_GEO;
  const strands = [];

  // 1. Back hair behind ears & shoulders (creates plush outer halo & flowing back locks)
  const backCount = 56;
  for (let i = 0; i < backCount; i++) {
    const t = i / (backCount - 1);
    const theta = Math.PI * (0.93 + t * 1.14);
    const ax = cx + Math.cos(theta) * (headRx + 6);
    const ay = headY + Math.sin(theta) * (headRy + 4);
    const nx = Math.cos(theta); // -1 left .. 1 right
    const side = nx < 0 ? -1 : 1;

    let len = 76 + Math.abs(nx) * 36 + rand() * 18;
    let angle = Math.PI * 0.5 + nx * 0.42;
    let curve = -nx * 0.25;
    let width = 22 + rand() * 7;
    let waveAmp = 0.18;
    let stiffness = 0.34;

    if (styleId === 'classic') {
      // Plush rounded snowy halo giving Classic Santa full, fluffy volume on top and around the ears!
      const partX = -0.22;
      const dir = nx < partX ? -1 : 1;
      if (Math.abs(nx) < 0.68) {
        angle = dir > 0 ? -0.22 + Math.abs(nx) * 0.6 : Math.PI + 0.22 - Math.abs(nx) * 0.6;
        curve = dir * 0.68;
        len = 62 + (1 - Math.abs(nx)) * 16 + rand() * 14;
      } else {
        angle = Math.PI * 0.5 + side * 0.26;
        curve = -side * 0.28;
        len = 78 + rand() * 20;
      }
      width = 23 + rand() * 7;
      waveAmp = 0.22;
    } else if (styleId === 'wizard') {
      len = 195 + Math.abs(nx) * 75 + rand() * 32;
      angle = Math.PI * 0.5 + side * 0.18;
      curve = -side * 0.12;
      waveAmp = 0.28;
      width = 16 + rand() * 5;
      stiffness = 0.18;
    } else if (styleId === 'afro') {
      len = 88 + rand() * 24;
      angle = theta;
      curve = (rand() - 0.5) * 0.8;
      waveAmp = 0.72;
      width = 18 + rand() * 6;
      stiffness = 0.52;
    } else if (styleId === 'spiky') {
      const spikeCluster = Math.round(t * 8) / 8;
      angle = Math.PI * (1.02 + spikeCluster * 0.96);
      len = 86 + (1 - Math.abs(nx)) * 34 + rand() * 18;
      curve = 0;
      waveAmp = 0.04;
      width = 16 + rand() * 5;
      stiffness = 0.65;
    } else if (styleId === 'pompadour') {
      len = 62 + (1 - Math.abs(nx)) * 38 + rand() * 15;
      angle = -Math.PI * 0.42 - (1 - t) * 0.38;
      curve = 0.68;
      waveAmp = 0.08;
      stiffness = 0.55;
    } else if (styleId === 'buns') {
      const nearBun = Math.abs(Math.abs(nx) - 0.68) < 0.28;
      len = nearBun ? 84 + rand() * 22 : 24;
      angle = theta;
      waveAmp = 0.45;
      stiffness = 0.55;
    } else if (styleId === 'mohawk') {
      len = Math.abs(nx) < 0.22 ? 128 + rand() * 22 : 0;
      angle = -Math.PI * 0.5 + nx * 0.35;
      waveAmp = 0.05;
      stiffness = 0.72;
    } else if (styleId === 'dapper') {
      len = 36 + rand() * 12;
      angle = Math.PI * 0.5 + side * 0.22;
      stiffness = 0.48;
    }

    strands.push(makeStrand({
      zone: 'hair',
      layer: 'back',
      ax,
      ay,
      angle,
      curve,
      waveAmp,
      waveFreq: styleId === 'afro' ? 3.4 : 1.6,
      wavePhase: rand() * Math.PI * 2,
      len,
      maxLen: 300,
      width,
      taper: 0.06,
      stiffness,
      gravity: styleId === 'spiky' || styleId === 'mohawk' || styleId === 'afro' ? 0.06 : 0.28,
      depthShade: 0.85,
      color,
      zOrder: -20 + rand() * 5,
    }));
  }

  // 2. Front Scalp Crown, Natural Hairline & Temples (~175 plush fuller tapered locks!)
  // Extra upper-crown volume row adds soft, cloud-like Santa fullness without covering his twinkling eyes!
  const rows = [
    { rxMul: 1.07, ryMul: 1.06, startA: Math.PI * 1.04, endA: Math.PI * 1.96, count: 44, depth: 0, shade: 0.90 },
    { rxMul: 1.02, ryMul: 0.99, startA: Math.PI * 0.96, endA: Math.PI * 2.04, count: 52, depth: 1, shade: 0.95 },
    { rxMul: 0.93, ryMul: 0.91, startA: Math.PI * 1.03, endA: Math.PI * 1.97, count: 46, depth: 2, shade: 0.99 },
    { rxMul: 0.85, ryMul: 0.84, startA: Math.PI * 1.10, endA: Math.PI * 1.90, count: 36, depth: 3, shade: 1.03 },
  ];

  for (const row of rows) {
    for (let i = 0; i < row.count; i++) {
      const t = i / (row.count - 1);
      const theta = row.startA + t * (row.endA - row.startA);
      const ax = cx + Math.cos(theta) * (headRx * row.rxMul) + (rand() - 0.5) * 6;
      const rawAy = headY + Math.sin(theta) * (headRy * row.ryMul) + (rand() - 0.5) * 5;
      const nx = (ax - cx) / headRx; // -1..1
      // Keep forehead open above eyebrows (eyebrows are at y=366)
      const ay = Math.abs(nx) < 0.78 ? Math.min(rawAy, 316 - (1 - Math.abs(nx)) * 20) : rawAy;
      const topness = Math.max(0, 1 - Math.abs(nx));
      const side = nx < 0 ? -1 : 1;

      // Rich plush base locks blended with soft medium accent locks (full & fluffy, never wispy!)
      const isWisp = i % 4 === 0;
      let width = isWisp ? (11 + rand() * 4) : (19 + rand() * 6);
      let angle = theta;
      let curve = 0;
      let waveAmp = 0.20;
      let waveFreq = 1.7;
      let len = 68;
      let stiffness = 0.36;
      let gravity = 0.22;

      switch (styleId) {
        case 'classic': {
          // Lush, billowy, softly rounded snowy Santa hair sweeping naturally off his brow & around his ears!
          const partX = -0.22;
          const dir = nx < partX ? -1 : 1;
          const distFromPart = Math.abs(nx - partX);

          if (Math.abs(nx) < 0.74) {
            // Sweeps smoothly sideways with lofty rounded volume above the forehead
            angle = dir > 0
              ? -0.34 + distFromPart * 0.92
              : Math.PI + 0.34 - distFromPart * 0.92;
            curve = dir * (0.62 + distFromPart * 0.38);
            len = 66 + distFromPart * 26 + topness * 14 + rand() * 14;
          } else {
            // Plush wavy temple locks framing Santa's ears
            angle = Math.PI * 0.5 + side * 0.22;
            curve = -side * 0.26;
            len = 74 + rand() * 20;
          }
          waveAmp = 0.22;
          stiffness = 0.44;
          gravity = 0.20;
          break;
        }

        case 'spiky': {
          // Sculpted rockstar anime spikes grouped cleanly into 7 crisp tapered peaks!
          const spikes = 7;
          const clusterIdx = Math.min(spikes - 1, Math.floor(t * spikes));
          const clusterCenter = (clusterIdx + 0.5) / spikes;
          const clusterTheta = Math.PI * (1.06 + clusterCenter * 0.88);
          const localOffset = (t * spikes - (clusterIdx + 0.5)); // -0.5..0.5

          // Strands in each cluster converge slightly toward the spike tip!
          angle = clusterTheta - localOffset * 0.24;
          curve = -localOffset * 0.18;
          len = (74 + topness * 52 + (clusterIdx % 2 === 0 ? 18 : 0)) * (1 - Math.abs(localOffset) * 0.28) + rand() * 10;
          width = isWisp ? 6 + rand() * 3 : 12 + rand() * 4;
          waveAmp = 0.03;
          stiffness = 0.68;
          gravity = 0.04;
          break;
        }

        case 'afro': {
          // Lush bouncy curly halo made of coiled spiral ringlets!
          angle = theta + (rand() - 0.5) * 0.25;
          len = 74 + topness * 26 + rand() * 18;
          curve = (rand() - 0.5) * 0.9;
          waveAmp = 0.85;
          waveFreq = 3.6;
          width = isWisp ? 8 + rand() * 3 : 14 + rand() * 4;
          stiffness = 0.56;
          gravity = 0.05;
          break;
        }

        case 'pompadour': {
          // Sleek retro Elvis/surf wave sweeping up and curling gracefully right!
          if (Math.abs(nx) < 0.72) {
            angle = -Math.PI * 0.45 - (1 - t) * 0.35 + (rand() - 0.5) * 0.08;
            curve = 0.88 + topness * 0.32;
            len = 84 + topness * 42 + rand() * 14;
            width = isWisp ? 7 + rand() * 3 : 14 + rand() * 4;
            waveAmp = 0.08;
            stiffness = 0.58;
            gravity = 0.06;
          } else {
            // Neat tapered sides
            angle = Math.PI * 0.5 + side * 0.15;
            curve = -side * 0.15;
            len = 36 + rand() * 12;
            width = 11 + rand() * 3;
            stiffness = 0.52;
          }
          break;
        }

        case 'buns': {
          // Two adorable curly pom-pom space buns on upper left & right + smooth parted bangs
          const inLeft = nx < -0.34 && nx > -0.86;
          const inRight = nx > 0.34 && nx < 0.86;
          if (inLeft || inRight) {
            const bSide = inLeft ? -1 : 1;
            const bx = cx + bSide * 114;
            const by = headY - 122;
            const toBun = Math.atan2(by - ay, bx - ax);
            angle = toBun + (rand() - 0.5) * 0.7;
            curve = bSide * (0.9 + rand() * 0.6);
            waveAmp = 0.62;
            waveFreq = 2.8;
            len = 66 + rand() * 24;
            width = 13 + rand() * 4;
            stiffness = 0.6;
            gravity = 0.05;
          } else {
            // Smooth center-parted hair sweeping neatly into the buns
            angle = nx < 0 ? Math.PI + 0.18 : -0.18;
            curve = nx < 0 ? -0.35 : 0.35;
            len = 48 + rand() * 12;
            width = 12 + rand() * 3;
            stiffness = 0.5;
          }
          break;
        }

        case 'mohawk': {
          // Dramatic tapered holiday mohawk crest + buzzed sides!
          if (Math.abs(nx) < 0.25) {
            angle = -Math.PI * 0.5 + nx * 0.38;
            curve = -nx * 0.45;
            len = 124 + (1 - Math.abs(nx) * 3.4) * 34 + rand() * 16;
            width = isWisp ? 7 + rand() * 3 : 13 + rand() * 4;
            waveAmp = 0.05;
            stiffness = 0.72;
            gravity = 0.03;
          } else {
            // Neat buzzed short stubble on the sides
            angle = theta;
            len = 9 + rand() * 4;
            width = 6;
            stiffness = 0.8;
            gravity = 0;
          }
          break;
        }

        case 'wizard': {
          // Center-parted silky long flowing locks sweeping outward around the temples (keeping eyes completely clear!)
          if (Math.abs(nx) < 0.52) {
            angle = side < 0 ? Math.PI + 0.16 : -0.16;
            curve = side * 0.92; // arches cleanly outward over the brow and cascades down past the ears!
            len = 84 + Math.abs(nx) * 58 + rand() * 16;
          } else {
            angle = Math.PI * 0.5 + side * 0.14;
            curve = -side * 0.12;
            len = 165 + Math.abs(nx) * 65 + rand() * 22;
          }
          waveAmp = 0.24;
          waveFreq = 2.2;
          width = isWisp ? 7 + rand() * 3 : 14 + rand() * 4;
          stiffness = 0.28;
          gravity = 0.32;
          break;
        }

        case 'dapper': {
          // Crisp gentleman side-parted slick hair
          const partX = -0.34;
          const dir = nx < partX ? -1 : 1;
          angle = dir > 0 ? -0.22 + (nx - partX) * 0.75 : Math.PI + 0.32;
          curve = dir * 0.52;
          len = 46 + topness * 18 + rand() * 10;
          width = isWisp ? 6 + rand() * 2 : 11 + rand() * 3;
          waveAmp = 0.05;
          stiffness = 0.55;
          gravity = 0.12;
          break;
        }
      }

      strands.push(makeStrand({
        zone: 'hair',
        layer: 'hair',
        ax,
        ay,
        angle,
        curve,
        waveAmp,
        waveFreq,
        wavePhase: rand() * Math.PI * 2,
        len,
        maxLen: 290,
        width,
        taper: 0.06,
        stiffness,
        gravity,
        depthShade: row.shade + (isWisp ? 0.04 : 0),
        color,
        zOrder: row.depth * 10 + (isWisp ? 6 : 0) + rand() * 2,
      }));
    }
  }

  return strands;
}

export function buildBeardPreset(styleId, color = DEFAULT_WHITE) {
  const rand = mulberry32(styleId.split('').reduce((s, ch) => s * 37 + ch.charCodeAt(0), 8888));
  const { cx, headY, headRx, headRy, mouthY } = SANTA_GEO;
  const strands = [];

  // 1. Lush, Plush, Full-Bodied Layered Beard Field (~215 overlapping locks across jawline, cheeks & chin)
  const beardRows = [
    { rx: headRx * 1.04, ry: headRy * 1.01, startA: 0.03, endA: Math.PI - 0.03, count: 68, depth: 0, shade: 0.88 },
    { rx: headRx * 0.94, ry: headRy * 0.93, startA: 0.10, endA: Math.PI - 0.10, count: 60, depth: 1, shade: 0.94 },
    { rx: headRx * 0.82, ry: headRy * 0.83, startA: 0.20, endA: Math.PI - 0.20, count: 50, depth: 2, shade: 0.99 },
    { rx: headRx * 0.68, ry: headRy * 0.71, startA: 0.36, endA: Math.PI - 0.36, count: 38, depth: 3, shade: 1.03 },
  ];

  for (const row of beardRows) {
    for (let i = 0; i < row.count; i++) {
      const t = i / (row.count - 1);
      const theta = row.startA + t * (row.endA - row.startA);
      const ax = cx + Math.cos(theta) * row.rx + (rand() - 0.5) * 7;
      const ay = headY + Math.sin(theta) * row.ry + (rand() - 0.5) * 7;

      // Keep eyes & rosy upper cheeks clear; leave smiling mouth opening clear!
      if (ay < 432) continue;
      if (Math.hypot(ax - cx, ay - (mouthY + 4)) < 38) continue;

      const nx = (ax - cx) / headRx; // -1..1
      const centerness = Math.max(0, 1 - Math.abs(nx));
      const side = nx < 0 ? -1 : 1;
      const isWisp = i % 4 === 0;

      let angle = Math.PI * 0.5 + nx * 0.26;
      let curve = -nx * 0.34; // curves softly into a lush, full, billowy Santa beard!
      let waveAmp = 0.22;
      let waveFreq = 1.8;
      let len = 128;
      let width = isWisp ? (11 + rand() * 4) : (20 + rand() * 6);
      let stiffness = 0.34;
      let gravity = 0.30;

      switch (styleId) {
        case 'classic': {
          // Iconic big, plush, billowy storybook Santa beard!
          len = 86 + Math.pow(centerness, 0.78) * 116 + rand() * 18 - row.depth * 5;
          angle = Math.PI * 0.5 + nx * 0.28 + (rand() - 0.5) * 0.08;
          curve = -nx * 0.42 + Math.sin(nx * 4) * 0.12;
          waveAmp = 0.24;
          waveFreq = 1.9;
          break;
        }
        case 'wizard': {
          // Extra-long majestic cascading wizard beard with gentle S-waves!
          len = 118 + Math.pow(centerness, 0.78) * 172 + rand() * 24 - row.depth * 6;
          angle = Math.PI * 0.5 + nx * 0.12;
          curve = -nx * 0.22;
          waveAmp = 0.26;
          waveFreq = 2.6;
          stiffness = 0.22;
          gravity = 0.38;
          break;
        }
        case 'tree': {
          // Sculpted Christmas Tree beard — wide flared layered pine boughs tapering to a point!
          const flare = Math.abs(nx) * 0.36;
          angle = Math.PI * 0.5 + side * flare;
          curve = side * 0.22;
          len = 84 + centerness * 124 + (Math.abs(nx) > 0.35 ? 24 : 0) + rand() * 14;
          waveAmp = 0.12;
          stiffness = 0.48;
          break;
        }
        case 'handlebar': {
          // Clean cheeks, crisp sculpted chin goatee!
          if (Math.abs(nx) < 0.32 && ay > 510) {
            angle = Math.PI * 0.5 + nx * 0.08;
            curve = -nx * 0.32;
            len = 48 + (1 - Math.abs(nx) * 2.6) * 34 + rand() * 10;
            width = isWisp ? 6 + rand() * 2.5 : 11 + rand() * 3.5;
            stiffness = 0.45;
          } else {
            len = 0;
          }
          break;
        }
        case 'chops': {
          // Bold fluffy mutton chops framing the jaw, clean rosy chin!
          if (Math.abs(nx) > 0.44) {
            angle = Math.PI * 0.5 + side * 0.34;
            curve = side * 0.28;
            len = 66 + Math.abs(nx) * 46 + rand() * 16;
            waveAmp = 0.22;
            stiffness = 0.44;
          } else {
            len = 0;
          }
          break;
        }
        case 'viking': {
          // Dramatic tapered V-beard sweeping cleanly into a sharp hero point!
          angle = Math.PI * 0.5 - nx * 0.18;
          curve = -nx * 0.42;
          len = 44 + Math.pow(centerness, 1.35) * 195 + rand() * 14;
          waveAmp = 0.12;
          stiffness = 0.44;
          break;
        }
        case 'cloud': {
          // Super curly bouncy ringlet beard!
          angle = Math.PI * 0.5 + nx * 0.36;
          curve = (rand() - 0.5) * 0.55;
          len = 86 + centerness * 78 + rand() * 18;
          waveAmp = 0.72;
          waveFreq = 3.4;
          stiffness = 0.46;
          gravity = 0.16;
          break;
        }
        case 'shaven': {
          // Clean shaven (0-length follicles remain ready for Magic Grow!)
          len = 0;
          break;
        }
      }

      strands.push(makeStrand({
        zone: 'beard',
        layer: 'beard',
        ax,
        ay,
        angle,
        curve,
        waveAmp,
        waveFreq,
        wavePhase: rand() * Math.PI * 2,
        len: Math.max(0, len),
        maxLen: 320,
        width,
        taper: 0.05,
        stiffness,
        gravity,
        depthShade: row.shade + (isWisp ? 0.04 : 0),
        color,
        zOrder: row.depth * 10 + (isWisp ? 6 : 0) + (1 - centerness) * 3 + rand(),
      }));
    }
  }

  // 2. Iconic Fluffy Cloud-Plush Santa Mustache (layered billowy curls, NOT straight carrots!)
  // Two full rounded cloud wings tucking softly beneath Santa's cherry nose and curving naturally into his beard
  const stachePerSide = 34;
  for (const side of [-1, 1]) {
    for (let i = 0; i < stachePerSide; i++) {
      const u = i / (stachePerSide - 1); // 0 right under nose center -> 1 outer cheek swirl
      const row = i % 3; // 0 = upper arch, 1 = plush middle cloud, 2 = lower draping lip curl
      const ax = cx + side * (2 + u * 36) + (rand() - 0.5) * 4;
      const ay = 463 + u * 8 + row * 5 + (rand() - 0.5) * 4;

      // Soft arched cloud flow: puffs outward & arches gracefully DOWN-and-OUT with playful curled ends
      let angle;
      let curve;
      let len;
      let width;
      let waveAmp = 0.28;
      let waveFreq = 1.9;
      let stiffness = 0.42;
      let taper = 0.22; // softly rounded fluffy tips rather than sharp carrot needles!

      if (styleId === 'handlebar') {
        // Sleek twirly curled-up dapper handlebar mustache
        angle = side < 0 ? Math.PI - 0.06 : 0.06;
        curve = -side * 1.55;
        len = 66 + (1 - u * 0.32) * 24 + rand() * 8;
        width = 11 + rand() * 4;
        waveAmp = 0.06;
        stiffness = 0.62;
        taper = 0.06;
      } else if (styleId === 'wizard') {
        // Lush long drooping wizard mustache flowing down into the beard
        angle = side < 0 ? Math.PI - 0.52 - row * 0.14 : 0.52 + row * 0.14;
        curve = side * (0.58 - u * 0.2);
        len = 66 + (1 - u * 0.25) * 26 + rand() * 12;
        width = 20 + rand() * 6;
        stiffness = 0.34;
        taper = 0.14;
      } else if (styleId === 'shaven') {
        angle = side < 0 ? Math.PI - 0.3 : 0.3;
        curve = side * 0.5;
        len = 0;
        width = 20;
      } else {
        // Classic Fluffy Jolly Santa Mustache!
        // Inner locks puff softly down/out over upper lip; outer locks curve roundly & finish in a cozy fluffy curl
        const droop = 0.36 + u * 0.38 + row * 0.22; // angles cleanly down-and-out (not flat horizontal!)
        angle = side < 0 ? Math.PI - droop : droop;
        // Upper locks curve gently outward & slightly up at the very fluffy curl; lower locks hug down softly
        curve = row === 2
          ? side * (0.45 - u * 0.25)
          : -side * (0.28 + u * 0.48);
        // Shorter, plumper cloud proportions so it frames the smile joyfully!
        const cloudBell = Math.sin(u * Math.PI * 0.85 + 0.25);
        len = 36 + cloudBell * 24 + (row === 1 ? 6 : 0) + rand() * 8;
        width = 21 + cloudBell * 7 + rand() * 5;
      }

      strands.push(makeStrand({
        zone: 'beard',
        layer: 'mustache',
        ax,
        ay,
        angle,
        curve,
        waveAmp,
        waveFreq,
        wavePhase: u * 2.4 + row,
        len,
        maxLen: 155,
        width,
        taper,
        stiffness,
        gravity: styleId === 'handlebar' ? 0.04 : 0.22,
        depthShade: 0.94 + row * 0.045,
        color,
        zOrder: 100 + row * 8 + (1 - u) * 6 + rand(),
      }));
    }
  }

  return strands;
}
