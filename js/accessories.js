// Festive Wearable Accessories, Placeable Stickers/Ornaments & Eraser System

export const WEARABLE_HATS = [
  { id: 'santa-hat', name: 'Santa Hat', emoji: '🎅', slot: 'hat', x: 450, y: 280, radius: 130 },
  { id: 'elf-hat', name: 'Elf Hat', emoji: '🧝', slot: 'hat', x: 450, y: 278, radius: 125 },
  { id: 'antlers', name: 'Antlers', emoji: '🦌', slot: 'hat', x: 450, y: 274, radius: 135 },
  { id: 'crown', name: 'Gold Crown', emoji: '👑', slot: 'hat', x: 450, y: 274, radius: 95 },
  { id: 'beanie', name: 'Pom Beanie', emoji: '🧶', slot: 'hat', x: 450, y: 284, radius: 120 },
  { id: 'tophat', name: 'Snowman Hat', emoji: '🎩', slot: 'hat', x: 450, y: 268, radius: 118 },
];

export const WEARABLE_FACE = [
  { id: 'gold-specs', name: 'Santa Specs', emoji: '👓', slot: 'glasses', x: 450, y: 404, radius: 85 },
  { id: 'cool-shades', name: 'Cool Shades', emoji: '🕶️', slot: 'glasses', x: 450, y: 404, radius: 88 },
  { id: 'star-shades', name: 'Star Shades', emoji: '🤩', slot: 'glasses', x: 450, y: 404, radius: 92 },
  { id: 'ski-goggles', name: 'Ski Goggles', emoji: '🥽', slot: 'glasses', x: 450, y: 398, radius: 95 },
  { id: 'bowtie', name: 'Festive Bow', emoji: '🎀', slot: 'neck', x: 450, y: 636, radius: 75 },
  { id: 'scarf', name: 'Cozy Scarf', emoji: '🧣', slot: 'neck', x: 450, y: 632, radius: 115 },
];

export const STICKER_ITEMS = [
  { id: 'bauble-red', name: 'Red Bauble', emoji: '🔴' },
  { id: 'bauble-gold', name: 'Gold Bauble', emoji: '🟡' },
  { id: 'bauble-blue', name: 'Blue Bauble', emoji: '🔵' },
  { id: 'candy-cane', name: 'Candy Cane', emoji: '🍬' },
  { id: 'snowflake', name: 'Snowflake', emoji: '❄️' },
  { id: 'holly', name: 'Holly Berry', emoji: '🌿' },
  { id: 'star', name: 'Gold Star', emoji: '⭐' },
  { id: 'bow', name: 'Ribbon Bow', emoji: '🎀' },
  { id: 'bell', name: 'Jingle Bell', emoji: '🔔' },
  { id: 'light-bulb', name: 'Twinkle Light', emoji: '💡' },
  { id: 'gift', name: 'Mini Gift', emoji: '🎁' },
  { id: 'heart', name: 'Sparkle Heart', emoji: '💖' },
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
