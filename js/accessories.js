// Festive Wearable Accessories, Placeable Stickers/Ornaments & Eraser System

export const WEARABLE_HATS = [
  { id: 'santa-hat', name: 'Santa Hat', emoji: '🎅', slot: 'hat', x: 450, y: 280, radius: 130 },
  { id: 'elf-hat', name: 'Elf Hat', emoji: '🧝', slot: 'hat', x: 450, y: 278, radius: 125 },
  { id: 'antlers', name: 'Antlers', emoji: '🦌', slot: 'hat', x: 450, y: 274, radius: 135 },
  { id: 'crown', name: 'Crown', emoji: '👑', slot: 'hat', x: 450, y: 274, radius: 95 },
  { id: 'beanie', name: 'Beanie', emoji: '🧶', slot: 'hat', x: 450, y: 284, radius: 120 },
  { id: 'tophat', name: 'Top Hat', emoji: '🎩', slot: 'hat', x: 450, y: 268, radius: 118 },
  { id: 'tree-hat', name: 'Tree Hat', emoji: '🎄', slot: 'hat', x: 450, y: 276, radius: 125 },
  { id: 'pirate-hat', name: 'Pirate', emoji: '🏴‍☠️', slot: 'hat', x: 450, y: 270, radius: 138 },
  { id: 'wizard-hat', name: 'Wizard', emoji: '🧙', slot: 'hat', x: 450, y: 276, radius: 132 },
  { id: 'cowboy-hat', name: 'Cowboy', emoji: '🤠', slot: 'hat', x: 450, y: 272, radius: 138 },
  { id: 'earmuffs', name: 'Earmuffs', emoji: '🎧', slot: 'hat', x: 450, y: 286, radius: 145 },
  { id: 'party-hat', name: 'Party Hat', emoji: '🎉', slot: 'hat', x: 450, y: 276, radius: 110 },
];

export const WEARABLE_FACE = [
  { id: 'gold-specs', name: 'Specs', emoji: '👓', slot: 'glasses', x: 450, y: 404, radius: 85 },
  { id: 'cool-shades', name: 'Shades', emoji: '🕶️', slot: 'glasses', x: 450, y: 404, radius: 88 },
  { id: 'star-shades', name: 'Stars', emoji: '🤩', slot: 'glasses', x: 450, y: 404, radius: 92 },
  { id: 'ski-goggles', name: 'Goggles', emoji: '🥽', slot: 'glasses', x: 450, y: 398, radius: 95 },
  { id: 'heart-shades', name: 'Hearts', emoji: '💖', slot: 'glasses', x: 450, y: 404, radius: 92 },
  { id: 'tree-shades', name: 'Xmas Trees', emoji: '🎄', slot: 'glasses', x: 450, y: 404, radius: 95 },
  { id: 'pixel-shades', name: 'Pixel', emoji: '👾', slot: 'glasses', x: 450, y: 404, radius: 92 },
  { id: 'rainbow-shades', name: 'Rainbow', emoji: '🌈', slot: 'glasses', x: 450, y: 404, radius: 90 },
  { id: 'neon-visor', name: 'Neon Visor', emoji: '⚡', slot: 'glasses', x: 450, y: 402, radius: 96 },
  { id: 'monocle', name: 'Monocle', emoji: '🧐', slot: 'glasses', x: 450, y: 404, radius: 80 },
  { id: 'bowtie', name: 'Bow Tie', emoji: '🎀', slot: 'neck', x: 450, y: 636, radius: 75 },
  { id: 'scarf', name: 'Scarf', emoji: '🧣', slot: 'neck', x: 450, y: 632, radius: 115 },
];

export const STICKER_ITEMS = [
  {
    id: 'snowflake',
    name: 'Snowflake',
    emoji: '❄️',
    svg: `<svg viewBox="0 0 48 48" fill="none"><g stroke="#38BDF8" stroke-width="4" stroke-linecap="round"><path d="M24 6V42M8.4 15L39.6 33M39.6 15L8.4 33"/></g><g stroke="#BAE6FD" stroke-width="2.2" stroke-linecap="round"><path d="M19 11L24 15L29 11M19 37L24 33L29 37M12 22L17 20L15 15M36 26L31 28L33 33M36 22L31 20L33 15M12 26L17 28L15 33"/></g><circle cx="24" cy="24" r="3.5" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/></svg>`,
  },
  {
    id: 'bauble-red',
    name: 'Red Bauble',
    emoji: '🔴',
    svg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="9" r="3.2" stroke="#B45309" stroke-width="2.2"/><rect x="19" y="10.5" width="10" height="5.5" rx="2" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/><circle cx="24" cy="28" r="14.5" fill="#EF4444" stroke="#B91C1C" stroke-width="2.4"/><path d="M12 29Q24 35 36 29" stroke="#FDE047" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/><ellipse cx="18.5" cy="22" rx="4.2" ry="2.6" transform="rotate(-28 18.5 22)" fill="#FFFFFF" opacity="0.72"/></svg>`,
  },
  {
    id: 'bauble-gold',
    name: 'Gold Bauble',
    emoji: '🟡',
    svg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="9" r="3.2" stroke="#92400E" stroke-width="2.2"/><rect x="19" y="10.5" width="10" height="5.5" rx="2" fill="#EAB308" stroke="#92400E" stroke-width="1.8"/><circle cx="24" cy="28" r="14.5" fill="#FACC15" stroke="#CA8A04" stroke-width="2.4"/><path d="M12 28Q24 22 36 28" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/><ellipse cx="18.5" cy="22" rx="4.2" ry="2.6" transform="rotate(-28 18.5 22)" fill="#FFFFFF" opacity="0.82"/></svg>`,
  },
  {
    id: 'bauble-blue',
    name: 'Blue Bauble',
    emoji: '🔵',
    svg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="9" r="3.2" stroke="#B45309" stroke-width="2.2"/><rect x="19" y="10.5" width="10" height="5.5" rx="2" fill="#FACC15" stroke="#B45309" stroke-width="1.8"/><circle cx="24" cy="28" r="14.5" fill="#38BDF8" stroke="#0369A1" stroke-width="2.4"/><path d="M12 29Q24 35 36 29" stroke="#E0F2FE" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/><ellipse cx="18.5" cy="22" rx="4.2" ry="2.6" transform="rotate(-28 18.5 22)" fill="#FFFFFF" opacity="0.78"/></svg>`,
  },
  {
    id: 'candy-cane',
    name: 'Candy Cane',
    emoji: '🍬',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M28 40V18C28 11 16 11 16 18" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round"/><path d="M28 40V18C28 11 16 11 16 18" stroke="#FFFFFF" stroke-width="7.5" stroke-linecap="round"/><path d="M28 40V18C28 11 16 11 16 18" stroke="#EF4444" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="5 7"/></svg>`,
  },
  {
    id: 'holly',
    name: 'Holly Berry',
    emoji: '🌿',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 26C16 14 7 18 7 25C13 31 19 30 24 26Z" fill="#16A34A" stroke="#14532D" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 26C32 14 41 18 41 25C35 31 29 30 24 26Z" fill="#22C55E" stroke="#14532D" stroke-width="2.2" stroke-linejoin="round"/><circle cx="20" cy="28" r="4.8" fill="#EF4444" stroke="#991B1B" stroke-width="1.6"/><circle cx="28" cy="28" r="4.8" fill="#EF4444" stroke="#991B1B" stroke-width="1.6"/><circle cx="24" cy="22" r="5" fill="#F43F5E" stroke="#991B1B" stroke-width="1.6"/></svg>`,
  },
  {
    id: 'star',
    name: 'Gold Star',
    emoji: '⭐',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 6L29.2 16.8L41 18.4L32.4 26.8L34.5 38.6L24 33L13.5 38.6L15.6 26.8L7 18.4L18.8 16.8L24 6Z" fill="#FACC15" stroke="#B45309" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 12L26.5 18L33 19" stroke="#FEF9C3" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'bow',
    name: 'Ribbon Bow',
    emoji: '🎀',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M21 24L13 39L20 37L24 27Z" fill="#EC4899" stroke="#9D174D" stroke-width="2"/><path d="M27 24L35 39L28 37L24 27Z" fill="#EC4899" stroke="#9D174D" stroke-width="2"/><path d="M24 23C15 11 6 16 9 25C12 31 19 27 24 23Z" fill="#F472B6" stroke="#9D174D" stroke-width="2.2"/><path d="M24 23C33 11 42 16 39 25C36 31 29 27 24 23Z" fill="#F472B6" stroke="#9D174D" stroke-width="2.2"/><circle cx="24" cy="23" r="4.8" fill="#EC4899" stroke="#9D174D" stroke-width="2.2"/></svg>`,
  },
  {
    id: 'bell',
    name: 'Jingle Bell',
    emoji: '🔔',
    svg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="10" r="4" fill="#EF4444"/><path d="M10 34C11 18 16 12 24 12C32 12 37 18 38 34H10Z" fill="#FACC15" stroke="#A16207" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="36.5" r="4.5" fill="#B45309"/><path d="M17 19C16 23 15.5 27 15.5 30" stroke="#FEF9C3" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'light-bulb',
    name: 'Twinkle Light',
    emoji: '💡',
    svg: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="27" r="16" fill="#34D399" opacity="0.22"/><rect x="19" y="8" width="10" height="8" rx="2.5" fill="#475569" stroke="#1E293B" stroke-width="2"/><ellipse cx="24" cy="28" rx="10.5" ry="13.5" fill="#34D399" stroke="#059669" stroke-width="2.4"/><ellipse cx="20.5" cy="23.5" rx="2.8" ry="5.2" transform="rotate(-14 20.5 23.5)" fill="#FFFFFF" opacity="0.78"/></svg>`,
  },
  {
    id: 'gift',
    name: 'Mini Gift',
    emoji: '🎁',
    svg: `<svg viewBox="0 0 48 48" fill="none"><rect x="10" y="17" width="28" height="23" rx="4" fill="#EF4444" stroke="#991B1B" stroke-width="2.4"/><rect x="21" y="17" width="6" height="23" fill="#FACC15"/><rect x="10" y="25" width="28" height="6" fill="#FACC15"/><circle cx="19" cy="13" r="4.5" stroke="#EAB308" stroke-width="3"/><circle cx="29" cy="13" r="4.5" stroke="#EAB308" stroke-width="3"/></svg>`,
  },
  {
    id: 'heart',
    name: 'Sparkle Heart',
    emoji: '💖',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 39C10 29 9 15 17 12C21 10.5 24 14 24 16.5C24 14 27 10.5 31 12C39 15 38 29 24 39Z" fill="#F43F5E" stroke="#9F1239" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="17.5" cy="18.5" rx="3.5" ry="2.1" transform="rotate(-28 17.5 18.5)" fill="#FFFFFF" opacity="0.72"/></svg>`,
  },
];

const ALL_WEARABLES = [...WEARABLE_HATS, ...WEARABLE_FACE];

export class AccessoryManager {
  constructor() {
    // Active wearables keyed by slot ('hat' | 'glasses' | 'neck')
    this.wearables = {
      hat: null,     // { id, x, y, scale, popAnim }
      glasses: null,
      neck: null,
    };
    // Free-placed stickers/ornaments anywhere on Santa
    this.stickers = []; // [{ uid, id, x, y, scale, rot, popAnim }]
    this.nextUid = 1;
    this.selectedStickerId = 'bauble-red';
  }

  getWearableMeta(id) {
    return ALL_WEARABLES.find((w) => w.id === id) || null;
  }

  toggleWearable(id) {
    const meta = this.getWearableMeta(id);
    if (!meta) return { added: false };
    const existing = this.wearables[meta.slot];
    if (existing && existing.id === id) {
      this.wearables[meta.slot] = null;
      return { added: false, removed: true, x: existing.x, y: existing.y };
    }
    this.wearables[meta.slot] = {
      id: meta.id,
      slot: meta.slot,
      x: meta.x,
      y: meta.y,
      scale: 1,
      popAnim: 1,
    };
    return { added: true, removed: false, x: meta.x, y: meta.y };
  }

  isWearableActive(id) {
    return Object.values(this.wearables).some((w) => w && w.id === id);
  }

  addSticker(id, x, y) {
    const item = {
      uid: this.nextUid++,
      id,
      x,
      y,
      scale: 0.92 + Math.random() * 0.24,
      rot: (Math.random() - 0.5) * 0.42,
      popAnim: 1,
    };
    this.stickers.push(item);
    return item;
  }

  // Find topmost draggable sticker or wearable at (x, y)
  hitTestItem(x, y, offsetY = 0) {
    // Check stickers from top (last) to bottom
    for (let i = this.stickers.length - 1; i >= 0; i--) {
      const st = this.stickers[i];
      const dist = Math.hypot(st.x - x, (st.y + offsetY) - y);
      if (dist <= 34 * st.scale) {
        return { kind: 'sticker', item: st, index: i };
      }
    }
    // Check wearables
    for (const slot of ['glasses', 'hat', 'neck']) {
      const w = this.wearables[slot];
      if (!w) continue;
      const meta = this.getWearableMeta(w.id);
      const r = (meta ? meta.radius : 80) * 0.72;
      const dist = Math.hypot(w.x - x, (w.y + offsetY) - y);
      if (dist <= r) {
        return { kind: 'wearable', item: w, slot };
      }
    }
    return null;
  }

  // Erase any stickers or wearables touched by the Accessory Eraser brush!
  eraseAt(x, y, radius, offsetY = 0) {
    const removedPoints = [];

    // 1. Erase stickers under eraser circle
    for (let i = this.stickers.length - 1; i >= 0; i--) {
      const st = this.stickers[i];
      const dist = Math.hypot(st.x - x, (st.y + offsetY) - y);
      if (dist <= radius + 24 * st.scale) {
        removedPoints.push({ x: st.x, y: st.y + offsetY });
        this.stickers.splice(i, 1);
      }
    }

    // 2. Erase wearables if eraser sweeps across their center zone
    for (const slot of ['glasses', 'hat', 'neck']) {
      const w = this.wearables[slot];
      if (!w) continue;
      const meta = this.getWearableMeta(w.id);
      const hitR = radius + (meta ? meta.radius * 0.45 : 40);
      const dist = Math.hypot(w.x - x, (w.y + offsetY) - y);
      if (dist <= hitR) {
        removedPoints.push({ x: w.x, y: w.y + offsetY });
        this.wearables[slot] = null;
      }
    }

    return removedPoints;
  }

  clearStickers() {
    this.stickers = [];
  }

  clearWearables() {
    this.wearables = { hat: null, glasses: null, neck: null };
  }

  clearAll() {
    this.wearables = { hat: null, glasses: null, neck: null };
    this.stickers = [];
  }

  getSelectedStickerMeta() {
    return STICKER_ITEMS.find((s) => s.id === this.selectedStickerId) || STICKER_ITEMS[0];
  }

  // Draws a soft live ghost preview of the currently selected sticker right at the cursor!
  drawStickerPreview(ctx, x, y, time) {
    ctx.save();
    ctx.globalAlpha = 0.74;
    this._drawSticker(ctx, {
      uid: 0,
      id: this.selectedStickerId,
      x,
      y,
      scale: 1.0,
      rot: 0,
      popAnim: 0,
    }, time);
    ctx.restore();
  }

  createSnapshot() {
    return {
      wearables: {
        hat: this.wearables.hat ? { ...this.wearables.hat } : null,
        glasses: this.wearables.glasses ? { ...this.wearables.glasses } : null,
        neck: this.wearables.neck ? { ...this.wearables.neck } : null,
      },
      stickers: this.stickers.map((s) => ({ ...s })),
    };
  }

  restoreSnapshot(snap) {
    this.wearables = {
      hat: snap.wearables.hat ? { ...snap.wearables.hat, popAnim: 0 } : null,
      glasses: snap.wearables.glasses ? { ...snap.wearables.glasses, popAnim: 0 } : null,
      neck: snap.wearables.neck ? { ...snap.wearables.neck, popAnim: 0 } : null,
    };
    this.stickers = snap.stickers.map((s) => ({ ...s, popAnim: 0 }));
  }

  hasActivePopAnim() {
    if (
      (this.wearables.hat && this.wearables.hat.popAnim > 0) ||
      (this.wearables.glasses && this.wearables.glasses.popAnim > 0) ||
      (this.wearables.neck && this.wearables.neck.popAnim > 0)
    ) {
      return true;
    }
    for (let i = 0; i < this.stickers.length; i++) {
      if (this.stickers[i].popAnim > 0) return true;
    }
    return false;
  }

  update(dt) {
    for (const w of Object.values(this.wearables)) {
      if (w && w.popAnim > 0) {
        w.popAnim = Math.max(0, w.popAnim - dt * 5.2);
      }
    }
    for (const st of this.stickers) {
      if (st.popAnim > 0) {
        st.popAnim = Math.max(0, st.popAnim - dt * 5.5);
      }
    }
  }

  draw(ctx, offsetY, time) {
    ctx.save();
    ctx.translate(0, offsetY);

    // 1. Neckwear first
    if (this.wearables.neck) {
      this._drawWearable(ctx, this.wearables.neck, time);
    }
    // 2. Eyewear
    if (this.wearables.glasses) {
      this._drawWearable(ctx, this.wearables.glasses, time);
    }
    // 3. Hats & Headwear
    if (this.wearables.hat) {
      this._drawWearable(ctx, this.wearables.hat, time);
    }
    // 4. Placed Stickers / Ornaments on top
    for (const st of this.stickers) {
      this._drawSticker(ctx, st, time);
    }

    ctx.restore();
  }

  _drawWearable(ctx, w, time) {
    const bounce = w.popAnim > 0 ? 1 + Math.sin(w.popAnim * Math.PI) * 0.24 : 1;
    ctx.save();
    ctx.translate(w.x, w.y);
    ctx.scale(w.scale * bounce, w.scale * bounce);

    switch (w.id) {
      case 'santa-hat':
        this._drawSantaHat(ctx, time);
        break;
      case 'elf-hat':
        this._drawElfHat(ctx, time);
        break;
      case 'antlers':
        this._drawAntlers(ctx);
        break;
      case 'crown':
        this._drawCrown(ctx);
        break;
      case 'beanie':
        this._drawBeanie(ctx);
        break;
      case 'tophat':
        this._drawTopHat(ctx);
        break;
      case 'tree-hat':
        this._drawTreeHat(ctx, time);
        break;
      case 'pirate-hat':
        this._drawPirateHat(ctx);
        break;
      case 'wizard-hat':
        this._drawWizardHat(ctx, time);
        break;
      case 'cowboy-hat':
        this._drawCowboyHat(ctx);
        break;
      case 'earmuffs':
        this._drawEarmuffs(ctx);
        break;
      case 'party-hat':
        this._drawPartyHat(ctx, time);
        break;
      case 'gold-specs':
        this._drawGoldSpecs(ctx);
        break;
      case 'cool-shades':
        this._drawCoolShades(ctx);
        break;
      case 'star-shades':
        this._drawStarShades(ctx);
        break;
      case 'ski-goggles':
        this._drawSkiGoggles(ctx);
        break;
      case 'heart-shades':
        this._drawHeartShades(ctx);
        break;
      case 'tree-shades':
        this._drawTreeShades(ctx);
        break;
      case 'pixel-shades':
        this._drawPixelShades(ctx);
        break;
      case 'rainbow-shades':
        this._drawRainbowShades(ctx);
        break;
      case 'neon-visor':
        this._drawNeonVisor(ctx, time);
        break;
      case 'monocle':
        this._drawMonocle(ctx);
        break;
      case 'bowtie':
        this._drawBowtie(ctx);
        break;
      case 'scarf':
        this._drawScarf(ctx);
        break;
    }

    ctx.restore();
  }

  _drawSantaHat(ctx, time) {
    const wag = Math.sin(time * 2.5) * 6;
    // Drooping red velvet cone
    const grad = ctx.createLinearGradient(-120, -140, 140, 60);
    grad.addColorStop(0, '#f43f5e');
    grad.addColorStop(0.5, '#dc2626');
    grad.addColorStop(1, '#991b1b');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-132, 34);
    ctx.quadraticCurveTo(-75, -135, 38, -142);
    ctx.quadraticCurveTo(150, -145, 168 + wag, -18 + wag * 0.4);
    ctx.quadraticCurveTo(128, -56, 86, -42);
    ctx.quadraticCurveTo(122, -6, 132, 34);
    ctx.closePath();
    ctx.fill();

    // Plush white pom-pom at tip
    ctx.fillStyle = '#fffdf9';
    ctx.strokeStyle = '#e2d9cb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(170 + wag, -8 + wag * 0.4, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fluffy scalloped white brim
    ctx.fillStyle = '#fffdf9';
    ctx.strokeStyle = '#e2d9cb';
    ctx.lineWidth = 2.5;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(i * 42, 34 + Math.abs(i) * 4, 32 - Math.abs(i) * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  _drawElfHat(ctx, time) {
    const wag = Math.sin(time * 3.1) * 5;
    // Tall pointed elf hat
    const grad = ctx.createLinearGradient(-100, -150, 100, 40);
    grad.addColorStop(0, '#34d399');
    grad.addColorStop(0.55, '#16a34a');
    grad.addColorStop(1, '#14532d');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-128, 36);
    ctx.quadraticCurveTo(-30, -155, 85 + wag, -155 + wag * 0.5);
    ctx.quadraticCurveTo(85, -45, 128, 36);
    ctx.closePath();
    ctx.fill();

    // Red zig-zag elf trim!
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.moveTo(-136, 42);
    const teeth = 6;
    for (let i = 0; i <= teeth; i++) {
      const tx = -136 + (i / teeth) * 272;
      const ty = i % 2 === 0 ? 48 : 14;
      ctx.lineTo(tx, ty);
    }
    ctx.lineTo(136, 10);
    ctx.quadraticCurveTo(0, -14, -136, 10);
    ctx.closePath();
    ctx.fill();

    // Golden jingle bell at tip
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(92 + wag, -150 + wag * 0.5, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  _drawAntlers(ctx) {
    // Festive headband
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 125, 138, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // Left & Right Antlers
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(64, 14);
      ctx.quadraticCurveTo(106, -55, 148, -118);
      ctx.stroke();

      // Inner tine
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(92, -32);
      ctx.quadraticCurveTo(75, -75, 58, -102);
      ctx.moveTo(118, -72);
      ctx.quadraticCurveTo(155, -75, 175, -94);
      ctx.stroke();

      // Cute reindeer ear
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.ellipse(115, 24, 34, 16, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fca5a5';
      ctx.beginPath();
      ctx.ellipse(115, 25, 20, 8, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Holly centerpiece on headband
    this._drawHollyMini(ctx, 0, -10, 0.9);
  }

  _drawCrown(ctx) {
    const grad = ctx.createLinearGradient(0, -100, 0, 40);
    grad.addColorStop(0, '#fef08a');
    grad.addColorStop(0.5, '#f59e0b');
    grad.addColorStop(1, '#b45309');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.moveTo(-104, 38);
    ctx.lineTo(-118, -58);
    ctx.lineTo(-56, -12);
    ctx.lineTo(0, -88);
    ctx.lineTo(56, -12);
    ctx.lineTo(118, -58);
    ctx.lineTo(104, 38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sparkling gems
    const gems = [
      [-56, 8, '#ef4444'],
      [0, -12, '#38bdf8'],
      [56, 8, '#22c55e'],
    ];
    for (const [gx, gy, gc] of gems) {
      ctx.fillStyle = gc;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(gx, gy, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  _drawBeanie(ctx) {
    // Cozy striped knit winter beanie
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 26, 128, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#2563eb';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-140, -68, 280, 26);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-140, -28, 280, 20);
    ctx.restore();

    // Ribbed cuff
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-138, 8, 276, 42, 20);
    ctx.fill();
    ctx.stroke();

    for (let x = -112; x <= 112; x += 22) {
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, 46);
      ctx.stroke();
    }

    // Big fluffy pom-pom on top
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(0, -106, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.arc(-9, -114, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawTopHat(ctx) {
    // Frosty classic black top hat with red ribbon & holly!
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;

    // Crown
    ctx.beginPath();
    ctx.moveTo(-88, 20);
    ctx.lineTo(-102, -135);
    ctx.quadraticCurveTo(0, -148, 102, -135);
    ctx.lineTo(88, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Red satin band
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-91, -18, 182, 32);

    // Wide brim
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.ellipse(0, 22, 152, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Shine
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(-62, -124, 24, 100);

    // Holly sprig on brim
    this._drawHollyMini(ctx, 56, -2, 0.95);
  }

  _drawTreeHat(ctx, time) {
    // Festive layered Christmas tree hat with ornaments & twinkling star topper!
    const tiers = [
      { y: 26, w: 146, h: 72, c: '#15803d' },
      { y: -24, w: 112, h: 68, c: '#16a34a' },
      { y: -74, w: 74, h: 66, c: '#22c55e' },
    ];
    for (const t of tiers) {
      ctx.fillStyle = t.c;
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.quadraticCurveTo(-t.w * 0.55, t.y - t.h * 0.2, -t.w, t.y);
      ctx.quadraticCurveTo(0, t.y + 22, t.w, t.y);
      ctx.quadraticCurveTo(t.w * 0.55, t.y - t.h * 0.2, 0, t.y - t.h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Golden garland ribbon swags
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-78, -28);
    ctx.quadraticCurveTo(0, -4, 78, -28);
    ctx.moveTo(-116, 16);
    ctx.quadraticCurveTo(0, 42, 116, 16);
    ctx.stroke();

    // Glowing mini baubles
    const bulbs = [
      [-64, 14, '#ef4444'], [0, 24, '#38bdf8'], [66, 14, '#ec4899'],
      [-42, -34, '#facc15'], [42, -34, '#ef4444'], [0, -74, '#38bdf8'],
    ];
    for (let i = 0; i < bulbs.length; i++) {
      const [bx, by, bc] = bulbs[i];
      ctx.fillStyle = bc;
      ctx.beginPath();
      ctx.arc(bx, by, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.beginPath();
      ctx.arc(bx - 3, by - 3, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shining star topper
    ctx.save();
    ctx.translate(0, -148);
    ctx.rotate(Math.sin(time * 3) * 0.12);
    this._traceStar(ctx, 26, 12, 5);
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 3;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawPirateHat(ctx) {
    // Red pirate bandana peek underneath
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(-132, 14, 264, 26, 12);
    ctx.fill();

    // Classic swashbuckling tricorn silhouette
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-162, 16);
    ctx.quadraticCurveTo(-136, -98, -48, -96);
    ctx.quadraticCurveTo(0, -138, 48, -96);
    ctx.quadraticCurveTo(136, -98, 162, 16);
    ctx.quadraticCurveTo(0, 38, -162, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gold braided trim along the top curve
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-152, 8);
    ctx.quadraticCurveTo(-128, -88, -46, -86);
    ctx.quadraticCurveTo(0, -126, 46, -86);
    ctx.quadraticCurveTo(128, -88, 152, 8);
    ctx.stroke();

    // Festive crossed candy canes + cheerful snowflake emblem!
    ctx.save();
    ctx.translate(0, -40);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-26, -18);
    ctx.lineTo(26, 18);
    ctx.moveTo(26, -18);
    ctx.lineTo(-26, 18);
    ctx.stroke();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 5;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(-26, -18);
    ctx.lineTo(26, 18);
    ctx.moveTo(26, -18);
    ctx.lineTo(-26, 18);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(0, -2, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(-5, -3, 3.2, 0, Math.PI * 2);
    ctx.arc(5, -3, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 2, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  _drawWizardHat(ctx, time) {
    const sway = Math.sin(time * 2.2) * 5;
    // Tall starry midnight-blue wizard cone
    const grad = ctx.createLinearGradient(-110, -165, 110, 35);
    grad.addColorStop(0, '#4338ca');
    grad.addColorStop(0.55, '#1e1b4b');
    grad.addColorStop(1, '#312e81');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.moveTo(-118, 20);
    ctx.quadraticCurveTo(-55, -135, 36 + sway, -168);
    ctx.quadraticCurveTo(68, -72, 118, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Wide magical tilted brim
    ctx.fillStyle = '#312e81';
    ctx.beginPath();
    ctx.ellipse(0, 22, 162, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Gold sash band
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(-114, 14);
    ctx.quadraticCurveTo(0, 28, 114, 14);
    ctx.stroke();

    // Glowing golden stars & crescent moon on cone!
    for (const [sx, sy, sr] of [[-40, -35, 12], [28, -96, 11], [48, -26, 10]]) {
      ctx.save();
      ctx.translate(sx, sy);
      this._traceStar(ctx, sr, sr * 0.45, 5);
      ctx.fillStyle = '#fde047';
      ctx.fill();
      ctx.restore();
    }
    // Crescent moon
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(-8, -76, 14, 0.3, Math.PI * 1.7);
    ctx.arc(0, -76, 10, Math.PI * 1.55, 0.45, true);
    ctx.closePath();
    ctx.fill();
  }

  _drawCowboyHat(ctx) {
    // Curved suede western brim
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-172, 8);
    ctx.quadraticCurveTo(-132, 42, 0, 34);
    ctx.quadraticCurveTo(132, 42, 172, 8);
    ctx.quadraticCurveTo(138, 18, 0, 12);
    ctx.quadraticCurveTo(-138, 18, -172, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sculpted dented cowboy crown
    const grad = ctx.createLinearGradient(0, -100, 0, 25);
    grad.addColorStop(0, '#d97706');
    grad.addColorStop(0.6, '#b45309');
    grad.addColorStop(1, '#78350f');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-104, 18);
    ctx.quadraticCurveTo(-96, -86, -42, -92);
    ctx.quadraticCurveTo(0, -68, 42, -92);
    ctx.quadraticCurveTo(96, -86, 104, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Festive red ribbon band & gold sheriff star!
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(-102, -4, 204, 22, 6);
    ctx.fill();

    ctx.save();
    ctx.translate(0, 7);
    this._traceStar(ctx, 18, 8, 5);
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 2.5;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawEarmuffs(ctx) {
    // Peppermint-striped headband arcing over Santa's crown down to his ears (earY=426, y=286 -> local +140)
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 140, 152, Math.PI * 1.02, Math.PI * 1.98);
    ctx.stroke();

    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 14;
    ctx.setLineDash([14, 14]);
    ctx.beginPath();
    ctx.arc(0, 140, 152, Math.PI * 1.02, Math.PI * 1.98);
    ctx.stroke();
    ctx.setLineDash([]);

    // Giant plush cozy ear puffs!
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * 150, 140);
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 32, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Fluffy white fur ring
      ctx.fillStyle = '#fffdf9';
      ctx.beginPath();
      ctx.ellipse(-side * 10, 0, 18, 38, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gloss highlight
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath();
      ctx.ellipse(side * 8, -14, 8, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  _drawPartyHat(ctx, time) {
    const bounce = Math.sin(time * 4) * 3;
    // Festive colorful cone hat
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-92, 26);
    ctx.lineTo(0, -148);
    ctx.lineTo(92, 26);
    ctx.quadraticCurveTo(0, 42, -92, 26);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-80, -120, 80, 30);
    grad.addColorStop(0, '#ec4899');
    grad.addColorStop(0.5, '#a855f7');
    grad.addColorStop(1, '#3b82f6');
    ctx.fillStyle = grad;
    ctx.fill();

    // Clip colorful polka dots & diagonal festive stripes inside cone
    ctx.save();
    ctx.clip();
    const dots = [
      [-32, -25, '#fde047'], [28, -42, '#34d399'], [-12, -88, '#38bdf8'],
      [34, 4, '#fde047'], [-46, 10, '#f472b6'], [6, -12, '#ffffff'],
    ];
    for (const [dx, dy, dc] of dots) {
      ctx.fillStyle = dc;
      ctx.beginPath();
      ctx.arc(dx, dy, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = '#6b21a8';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Scalloped golden tinsel brim
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 2.5;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(i * 28, 28 + Math.abs(i) * 1.5, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Bouncy sparkly pom-pom on top!
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, -152 + bounce, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawGoldSpecs(ctx) {
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 6;
    ctx.fillStyle = 'rgba(224, 242, 254, 0.34)';

    for (const sx of [-52, 52]) {
      ctx.beginPath();
      ctx.arc(sx, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glass sparkle
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(sx, 0, 22, Math.PI * 1.15, Math.PI * 1.48);
      ctx.stroke();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 6;
    }

    // Bridge & temples
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.quadraticCurveTo(0, -10, 20, 0);
    ctx.moveTo(-84, -4);
    ctx.lineTo(-125, -12);
    ctx.moveTo(84, -4);
    ctx.lineTo(125, -12);
    ctx.stroke();
  }

  _drawCoolShades(ctx) {
    // Sleek dark festive sunglasses
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;

    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.beginPath();
      ctx.roundRect(10, -24, 84, 52, [10, 14, 24, 20]);
      ctx.fill();
      ctx.stroke();

      // Cool diagonal glare
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.beginPath();
      ctx.moveTo(24, -18);
      ctx.lineTo(44, -18);
      ctx.lineTo(22, 22);
      ctx.lineTo(14, 22);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Top bar
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-105, -26, 210, 12);
  }

  _drawStarShades(ctx) {
    for (const sx of [-54, 54]) {
      ctx.save();
      ctx.translate(sx, 0);
      this._traceStar(ctx, 44, 22, 5);
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#ea580c';
      ctx.lineWidth = 4.5;
      ctx.fill();
      ctx.stroke();

      this._traceStar(ctx, 30, 15, 5);
      ctx.fillStyle = 'rgba(236, 72, 153, 0.72)';
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-18, -2);
    ctx.lineTo(18, -2);
    ctx.stroke();
  }

  _drawSkiGoggles(ctx) {
    // Strap
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-142, -16, 284, 30);

    // Outer white goggle frame
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-114, -40, 228, 82, 34);
    ctx.fill();
    ctx.stroke();

    // Iridescent reflective lens
    const lens = ctx.createLinearGradient(-100, -30, 100, 30);
    lens.addColorStop(0, '#38bdf8');
    lens.addColorStop(0.5, '#a855f7');
    lens.addColorStop(1, '#f472b6');
    ctx.fillStyle = lens;
    ctx.beginPath();
    ctx.roundRect(-98, -28, 196, 58, 24);
    ctx.fill();

    // Bright reflection streak
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.ellipse(-42, -10, 34, 9, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawHeartShades(ctx) {
    for (const sx of [-54, 54]) {
      ctx.save();
      ctx.translate(sx, 4);
      // White retro rim
      ctx.beginPath();
      ctx.moveTo(0, 34);
      ctx.bezierCurveTo(-48, 8, -46, -34, -20, -34);
      ctx.bezierCurveTo(-6, -34, 0, -22, 0, -16);
      ctx.bezierCurveTo(0, -22, 6, -34, 20, -34);
      ctx.bezierCurveTo(46, -34, 48, 8, 0, 34);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 3.5;
      ctx.fill();
      ctx.stroke();

      // Glossy hot-pink heart lens
      ctx.scale(0.82, 0.82);
      ctx.fillStyle = 'rgba(236, 72, 153, 0.84)';
      ctx.fill();

      // Glint
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath();
      ctx.ellipse(-15, -14, 9, 5, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-18, -4);
    ctx.lineTo(18, -4);
    ctx.stroke();
  }

  _drawTreeShades(ctx) {
    // Novelty Christmas tree party frames!
    for (const sx of [-54, 54]) {
      ctx.save();
      ctx.translate(sx, 2);
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, -42);
      ctx.lineTo(-26, -8);
      ctx.lineTo(-14, -8);
      ctx.lineTo(-36, 28);
      ctx.lineTo(36, 28);
      ctx.lineTo(14, -8);
      ctx.lineTo(26, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner dark green tinted lens
      ctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
      ctx.beginPath();
      ctx.roundRect(-20, -8, 40, 28, 8);
      ctx.fill();

      // Tiny gold star on each tree peak!
      ctx.save();
      ctx.translate(0, -44);
      this._traceStar(ctx, 11, 5, 5);
      ctx.fillStyle = '#fde047';
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-22, 4);
    ctx.lineTo(22, 4);
    ctx.stroke();
  }

  _drawPixelShades(ctx) {
    // Classic 8-bit "Deal With It" pixel sunglasses!
    const p = 11; // crisp pixel block size
    ctx.fillStyle = '#0f172a';
    // Top bar across both eyes
    ctx.fillRect(-10 * p, -2 * p, 20 * p, p);
    // Left & right stepped pixel lenses
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? -9 * p : 2 * p;
      ctx.fillRect(x0, -1 * p, 7 * p, p);
      ctx.fillRect(x0 + p, 0, 5 * p, p);
      ctx.fillRect(x0 + 2 * p, 1 * p, 3 * p, p);

      // Iconic white 8-bit diagonal glare pixels!
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x0 + p, -1 * p, p, p);
      ctx.fillRect(x0 + 2 * p, 0, p, p);
      ctx.fillRect(x0 + 3 * p, -1 * p, p, p);
      ctx.fillStyle = '#0f172a';
    }
  }

  _drawRainbowShades(ctx) {
    // Retro oversized round rainbow party glasses with gold wire frames!
    const grad = ctx.createLinearGradient(-95, -24, 95, 24);
    grad.addColorStop(0, 'rgba(239, 68, 68, 0.78)');
    grad.addColorStop(0.25, 'rgba(250, 204, 21, 0.78)');
    grad.addColorStop(0.5, 'rgba(34, 197, 94, 0.78)');
    grad.addColorStop(0.75, 'rgba(56, 189, 248, 0.78)');
    grad.addColorStop(1, 'rgba(168, 85, 247, 0.78)');

    for (const sx of [-54, 54]) {
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(sx, 2, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.ellipse(sx - 12, -10, 10, 5, -0.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.quadraticCurveTo(0, -10, 18, 0);
    ctx.stroke();
  }

  _drawNeonVisor(ctx, time) {
    // Futuristic glowing wrap-around party visor!
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-114, -26, 228, 56, [14, 14, 28, 28]);
    ctx.fill();
    ctx.stroke();

    const grad = ctx.createLinearGradient(-104, 0, 104, 0);
    grad.addColorStop(0, '#06b6d4');
    grad.addColorStop(0.5, '#a855f7');
    grad.addColorStop(1, '#ec4899');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(-104, -18, 208, 40, [10, 10, 22, 22]);
    ctx.fill();

    // Animated scanning neon light bar!
    const sweepX = Math.sin(time * 3.2) * 76;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.beginPath();
    ctx.roundRect(sweepX - 18, -14, 36, 32, 8);
    ctx.fill();
  }

  _drawMonocle(ctx) {
    // Fancy golden monocle over Santa's right eye (viewer's right: +52) with dangling chain!
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(84, 8);
    ctx.quadraticCurveTo(106, 75, 92, 138);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(224, 242, 254, 0.36)';
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(52, 0, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner gold bezel & crisp shine
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(52, 0, 24, Math.PI * 1.15, Math.PI * 1.55);
    ctx.stroke();
  }

  _drawBowtie(ctx) {
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(74, -34);
      ctx.quadraticCurveTo(86, 0, 74, 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gold polka dots
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(46, -8, 6, 0, Math.PI * 2);
      ctx.arc(58, 12, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Center knot
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(-18, -18, 36, 36, 10);
    ctx.fill();
    ctx.stroke();
  }

  _drawScarf(ctx) {
    // Hanging tail
    ctx.fillStyle = '#16a34a';
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(42, 16, 54, 138, 16);
    ctx.fill();
    ctx.stroke();

    // Stripes on tail
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(44, 52, 50, 18);
    ctx.fillRect(44, 96, 50, 18);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(44, 76, 50, 10);

    // Fringe tassels
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 5;
    for (let x = 50; x <= 88; x += 9) {
      ctx.beginPath();
      ctx.moveTo(x, 152);
      ctx.lineTo(x, 174);
      ctx.stroke();
    }

    // Wrap around neck
    ctx.fillStyle = '#16a34a';
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-124, -22, 248, 56, 28);
    ctx.fill();
    ctx.stroke();

    // Stripes on wrap
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-85, -20, 22, 52);
    ctx.fillRect(-20, -20, 22, 52);
    ctx.fillRect(45, -20, 22, 52);
  }

  _drawSticker(ctx, st, time) {
    const bounce = st.popAnim > 0 ? 1 + Math.sin(st.popAnim * Math.PI) * 0.35 : 1;
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(st.rot);
    ctx.scale(st.scale * bounce, st.scale * bounce);

    switch (st.id) {
      case 'bauble-red':
        this._drawBauble(ctx, '#ef4444', '#b91c1c', '#fca5a5');
        break;
      case 'bauble-gold':
        this._drawBauble(ctx, '#facc15', '#b45309', '#fef9c3');
        break;
      case 'bauble-blue':
        this._drawBauble(ctx, '#38bdf8', '#0369a1', '#e0f2fe');
        break;
      case 'candy-cane':
        this._drawCandyCane(ctx);
        break;
      case 'snowflake':
        this._drawSnowflakeSticker(ctx);
        break;
      case 'holly':
        this._drawHollyMini(ctx, 0, 0, 1.05);
        break;
      case 'star':
        this._traceStar(ctx, 28, 13, 5);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();
        break;
      case 'bow':
        this._drawRibbonBowSticker(ctx);
        break;
      case 'bell':
        this._drawBellSticker(ctx);
        break;
      case 'light-bulb':
        this._drawLightSticker(ctx, time, st.uid);
        break;
      case 'gift':
        this._drawGiftSticker(ctx);
        break;
      case 'heart':
        this._drawHeartSticker(ctx);
        break;
    }

    ctx.restore();
  }

  _drawBauble(ctx, main, dark, shine) {
    // Cap
    ctx.fillStyle = '#eab308';
    ctx.fillRect(-7, -29, 14, 10);
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -32, 5, 0, Math.PI * 2);
    ctx.stroke();

    // Sphere
    const g = ctx.createRadialGradient(-8, -8, 3, 0, 2, 25);
    g.addColorStop(0, shine);
    g.addColorStop(0.35, main);
    g.addColorStop(1, dark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 2, 23, 0, Math.PI * 2);
    ctx.fill();

    // Gloss dot
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.beginPath();
    ctx.ellipse(-8, -7, 6, 4, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawCandyCane(ctx) {
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(6, 26);
    ctx.lineTo(6, -12);
    ctx.arc(-6, -12, 12, 0, Math.PI, true);
    ctx.stroke();

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 10;
    ctx.setLineDash([7, 9]);
    ctx.beginPath();
    ctx.moveTo(6, 26);
    ctx.lineTo(6, -12);
    ctx.arc(-6, -12, 12, 0, Math.PI, true);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  _drawSnowflakeSticker(ctx) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -24);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -23);
      ctx.moveTo(-6, -14);
      ctx.lineTo(0, -18);
      ctx.lineTo(6, -14);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawHollyMini(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(-0.35);
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(18, -16, 36, -2);
      ctx.quadraticCurveTo(18, 16, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    for (const [bx, by] of [[-7, 4], [7, 4], [0, -4]]) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(bx, by, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      ctx.arc(bx - 2, by - 2, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawRibbonBowSticker(ctx) {
    ctx.fillStyle = '#ec4899';
    ctx.strokeStyle = '#9d174d';
    ctx.lineWidth = 3;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(16, -24, 34, -14, 28, 4);
      ctx.bezierCurveTo(22, 18, 6, 8, 0, 0);
      ctx.fill();
      ctx.stroke();
      // Ribbon tail
      ctx.beginPath();
      ctx.moveTo(3, 4);
      ctx.lineTo(16, 26);
      ctx.lineTo(6, 24);
      ctx.lineTo(0, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  _drawBellSticker(ctx) {
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-20, 14);
    ctx.quadraticCurveTo(-18, -22, 0, -22);
    ctx.quadraticCurveTo(18, -22, 20, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(0, 18, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(0, -22, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawLightSticker(ctx, time, uid) {
    const palette = ['#f43f5e', '#facc15', '#34d399', '#38bdf8', '#c084fc'];
    const c = palette[uid % palette.length];
    const pulse = 0.65 + 0.35 * Math.sin(time * 5 + uid);

    ctx.fillStyle = c;
    ctx.globalAlpha = pulse * 0.4;
    ctx.beginPath();
    ctx.arc(0, 6, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#475569';
    ctx.fillRect(-7, -22, 14, 12);

    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(0, 6, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.ellipse(-5, 0, 4, 8, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawGiftSticker(ctx) {
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#991b1b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-20, -14, 40, 36, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.fillRect(-5, -14, 10, 36);
    ctx.fillRect(-20, -1, 40, 10);

    // Top bow loops
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-7, -19, 7, 0, Math.PI * 2);
    ctx.arc(7, -19, 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  _drawHeartSticker(ctx) {
    ctx.fillStyle = '#f43f5e';
    ctx.strokeStyle = '#9f1239';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-30, 4, -28, -22, -12, -22);
    ctx.bezierCurveTo(-4, -22, 0, -14, 0, -10);
    ctx.bezierCurveTo(0, -14, 4, -22, 12, -22);
    ctx.bezierCurveTo(28, -22, 30, 4, 0, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.ellipse(-10, -10, 5, 3, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  _traceStar(ctx, outerR, innerR, points) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / points - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
}
