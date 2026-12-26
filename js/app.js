// Santa's North Pole Salon — Main Interactive Game Controller

import { SoundEngine } from './sound.js';
import { SantaRenderer, SANTA_GEO, SCENES, OUTFITS } from './santa.js';
import { HAIR_STYLES, BEARD_STYLES } from './presets.js';
import { HairEngine, hexToRgb } from './hairEngine.js';
import { SelfieGallery } from './gallery.js';
import {
  AccessoryManager,
  WEARABLE_HATS,
  WEARABLE_FACE,
  STICKER_ITEMS,
} from './accessories.js';

const COLOR_SWATCHES = [
  { name: 'Snow White', hex: '#f8faff' },
  { name: 'Candy Red', hex: '#e63946' },
  { name: 'Pine Green', hex: '#16a34a' },
  { name: 'Ice Blue', hex: '#38bdf8' },
  { name: 'Gold Sparkle', hex: '#facc15' },
  { name: 'Bubblegum Pink', hex: '#ec4899' },
  { name: 'Royal Purple', hex: '#9333ea' },
  { name: 'Gingerbread', hex: '#f97316' },
  { name: 'Mint Frost', hex: '#2dd4bf' },
  { name: 'Midnight Blue', hex: '#1d4ed8' },
  { name: 'Cocoa Brown', hex: '#7c3f1d' },
  { name: 'Jet Black', hex: '#1e293b' },
  { name: 'Electric Lime', hex: '#84cc16' },
  { name: 'Coral Peach', hex: '#fb7185' },
  { name: 'Rainbow Magic', rainbow: true },
];

const TOOL_META = {
  scissors: { icon: '✂️', name: 'Scissors', hasSize: true, isGrooming: true },
  trimmer: { icon: '💈', name: 'Trimmers', hasSize: true, isGrooming: true },
  razor: { icon: '🪒', name: 'Razor', hasSize: true, isGrooming: true },
  grow: { icon: '🧪', name: 'Magic Grow', hasSize: true, isGrooming: true },
  color: { icon: '🎨', name: 'Color Spray', hasSize: true, isGrooming: true },
  dryer: { icon: '💨', name: 'Blow Dryer', hasSize: true, isGrooming: true },
  accessory: { icon: '🔴', name: 'Decor Stamp', hasSize: false, isGrooming: false },
  wear: { icon: '🎩', name: 'Adjust Wear', hasSize: false, isGrooming: false },
  eraser: { icon: '🧽', name: 'Eraser', hasSize: true, isGrooming: false },
};

const DRYER_META = {
  low: { icon: '🌬️', name: 'Gentle' },
  medium: { icon: '💨', name: 'Breezy' },
  high: { icon: '🌪️', name: 'Turbo' },
};

const TOOL_TIPS = {
  scissors: '✂️ Drag to snip hair & beard!',
  trimmer: '💈 Buzz for short neat stubble!',
  razor: '🪒 Glide to shave smooth & foamy!',
  grow: '🧪 Spray to sprout magic hair!',
  color: '🎨 Spray stripes or pick Any Color!',
  dryer: '💨 Blow & swish hair any way!',
  accessory: '✨ Tap Santa to place, or drag to move!',
  wear: '🎩 Tap hats & glasses, or drag items on Santa!',
  eraser: '🧽 Rub over decor or wearables to erase!',
};

const ERASER_ICON_SVG = `<svg viewBox="0 0 48 48" fill="none"><path d="M12 29L27 14C29 12 32 12 34 14L38 18C40 20 40 23 38 25L25 38H15L10 33C8.5 31.5 10 30.5 12 29Z" fill="#FB7185" stroke="#9F1239" stroke-width="2.5" stroke-linejoin="round"/><path d="M19 22L29 32" stroke="#FFF1F2" stroke-width="2.5"/><line x1="10" y1="38" x2="38" y2="38" stroke="#9F1239" stroke-width="2.5" stroke-linecap="round"/></svg>`;

const BRUSH_RADII = {
  small: 28,
  medium: 46,
  large: 70,
};

const SIZE_ORDER = ['small', 'medium', 'large'];
const SIZE_NAMES = { small: 'Small', medium: 'Medium', large: 'Big' };
const SIZE_SHORT = { small: 'S', medium: 'M', large: 'L' };

// Smart frame pacing thresholds (in ms):
// - Active (60fps): 14ms threshold locks 120Hz ProMotion screens cleanly to 60fps without dropping vblanks on 60Hz screens
// - Calm Idle (30fps): 30ms threshold locks both 60Hz and 120Hz screens cleanly to 30fps
const ACTIVE_FRAME_MIN_MS = 14;
const IDLE_FRAME_MIN_MS = 30;
const MAX_CANVAS_DPR = 1.5;

class SantaSalonApp {
  constructor() {
    this.canvas = document.getElementById('santa-canvas');
    // Opaque canvas skips compositor alpha blending with page background
    this.ctx = this.canvas.getContext('2d', { alpha: false });

    this.sound = new SoundEngine();
    this.santa = new SantaRenderer();
    this.hair = new HairEngine();
    this.accessories = new AccessoryManager();

    // Unified Primary Action -> Contextual Option Ribbon state
    this.activePrimary = 'trim';
    this.activeTrimTool = 'scissors';
    this.lastGroomingTool = 'scissors';
    this.decorMode = 'stamp'; // 'stamp' | 'eraser'
    this.wearMode = 'adjust'; // 'adjust' | 'eraser'
    this.wearSubTab = 'outfits'; // 'outfits' | 'hats' | 'glasses' | 'neck'
    this.stylesSubTab = 'hair'; // 'hair' | 'beard'
    this.activeTool = 'scissors';
    this.dryerStrength = 'medium'; // 'low' | 'medium' | 'high'
    this.brushSizeKey = 'medium';
    this.selectedColor = { name: 'Candy Red', hex: '#e63946', rgb: hexToRgb('#e63946'), rainbow: false };

    // Viewport transform (maps virtual 900x900 stage cleanly into canvas)
    this.view = { width: 900, height: 900, dpr: 1, scale: 1, offsetX: 0, offsetY: 0 };

    // Pointer tracking
    this.pointer = {
      inside: false,
      down: false,
      id: null,
      type: 'mouse',
      x: 450,
      y: 420,
      prevX: 450,
      prevY: 420,
      snipAnim: 0,
      draggingItem: null, // { kind, item, dx, dy }
      strokeModified: false,
      pendingSnapshot: null,
    };

    // Preload app icon image & initialize persistent Selfie Gallery (IndexedDB)
    this._brandIconImg = new Image();
    this._brandIconImg.src = 'icons/icon-192.png';
    this.gallery = new SelfieGallery();
    this.activeGalleryIndex = 0;

    // Undo stack (max 25 states)
    this.undoStack = [];
    this.maxUndo = 25;

    // Animation loop timing, smart frame pacing & visibility pause
    this.lastFrame = performance.now();
    this._lastRenderTime = 0;
    this.elapsed = 0;
    this._activeUntil = performance.now() + 1200;
    this._rafId = null;
    this._paused = typeof document !== 'undefined' && document.hidden;
    this._boundLoop = (now) => this._loop(now);

    // Lightweight zero-allocation performance telemetry exposed on window.__perfStats
    this._perfWindowStart = performance.now();
    this._perfFrameCount = 0;
    this._perfWorkMsAccum = 0;
    this._perfStats = {
      fps: 0,
      targetFps: 60,
      mode: this._paused ? 'paused' : 'active-60',
      avgFrameCpuMs: 0,
      lastFrameCpuMs: 0,
      dpr: 1,
      canvasWidth: 900,
      canvasHeight: 900,
      canvasPixels: 810000,
      hairSettled: false,
      strandCount: 0,
      renderedFrames: 0,
      skippedRafTicks: 0,
      caches: this.santa._cacheStats,
    };
    if (typeof window !== 'undefined') {
      window.__perfStats = this._perfStats;
    }

    this._initUI();
    this._initCanvasResize();
    this._initPointerEvents();
    this._initVisibilityPause();
    this._syncUIState();
    this.gallery.load().then(() => this._syncGalleryBadge());

    // Start loop only if tab is visible
    if (!this._paused) {
      this._scheduleFrame();
    }
  }

  _markActive(durationMs = 1000) {
    const until = performance.now() + durationMs;
    if (until > this._activeUntil) this._activeUntil = until;
  }

  _scheduleFrame() {
    if (this._paused || this._rafId !== null) return;
    this._rafId = requestAnimationFrame(this._boundLoop);
  }

  _initVisibilityPause() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this._paused = true;
        this._perfStats.mode = 'paused';
        this._perfStats.fps = 0;
        if (this._rafId !== null) {
          cancelAnimationFrame(this._rafId);
          this._rafId = null;
        }
      } else {
        this._paused = false;
        const now = performance.now();
        this.lastFrame = now;
        this._lastRenderTime = 0;
        this._perfWindowStart = now;
        this._perfFrameCount = 0;
        this._perfWorkMsAccum = 0;
        this._markActive(800);
        this._scheduleFrame();
      }
    });
  }

  // ==================== UI INITIALIZATION ====================

  _initUI() {
    const studioMain = document.getElementById('studio-main');
    const drawerToggleBtn = document.getElementById('btn-drawer-toggle');

    this._setDrawerCollapsed = (collapsed) => {
      if (!studioMain) return;
      studioMain.classList.toggle('drawer-collapsed', collapsed);
      if (drawerToggleBtn) {
        drawerToggleBtn.setAttribute('aria-expanded', String(!collapsed));
        drawerToggleBtn.setAttribute('aria-label', collapsed ? 'Show options' : 'Hide options');
      }
      if (this._resizeCanvas) this._resizeCanvas();
    };

    if (drawerToggleBtn) {
      drawerToggleBtn.addEventListener('click', () => {
        const isCollapsed = studioMain.classList.contains('drawer-collapsed');
        this._setDrawerCollapsed(!isCollapsed);
        this.sound.playPop(1.15);
      });
    }

    // Horizontal mouse-wheel scrolling on Option Ribbon & Primary Bar for desktop mice
    const ribbonScroll = document.getElementById('ribbon-scroll');
    if (ribbonScroll) {
      ribbonScroll.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && ribbonScroll.scrollWidth > ribbonScroll.clientWidth) {
          e.preventDefault();
          ribbonScroll.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    }

    // Inline Sub-Category Switchers for Wear (Outfits / Hats / Glasses / Neck) & Styles (Hair / Beard)
    const wearSections = {
      outfits: document.getElementById('wearable-outfits'),
      hats: document.getElementById('wearable-hats'),
      glasses: document.getElementById('wearable-glasses'),
      neck: document.getElementById('wearable-neck'),
    };
    const setWearSubTab = (subId) => {
      this.wearSubTab = subId;
      document.querySelectorAll('[data-wear-sub]').forEach((b) => {
        const active = b.dataset.wearSub === subId;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.entries(wearSections).forEach(([key, el]) => {
        if (el) el.hidden = key !== subId;
      });
      if (ribbonScroll) ribbonScroll.scrollLeft = 0;
    };
    document.querySelectorAll('[data-wear-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setWearSubTab(btn.dataset.wearSub);
        this.sound.playPop(1.18);
      });
    });

    const styleSections = {
      hair: document.getElementById('hair-style-grid'),
      beard: document.getElementById('beard-style-grid'),
    };
    const setStylesSubTab = (subId) => {
      this.stylesSubTab = subId;
      document.querySelectorAll('[data-styles-sub]').forEach((b) => {
        const active = b.dataset.stylesSub === subId;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.entries(styleSections).forEach(([key, el]) => {
        if (el) el.hidden = key !== subId;
      });
      if (ribbonScroll) ribbonScroll.scrollLeft = 0;
    };
    document.querySelectorAll('[data-styles-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setStylesSubTab(btn.dataset.stylesSub);
        this.sound.playPop(1.18);
      });
    });

    // 1. Unified Primary Action Buttons (Trim, Grow, Color, Styles, Dryer, Wear, Decor, Scenes)
    document.querySelectorAll('.primary-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const primaryId = btn.dataset.primary;
        const alreadyActive = this.activePrimary === primaryId;

        if (alreadyActive) {
          // Tapping the already-active primary button toggles collapsing the option ribbon!
          const isCollapsed = studioMain.classList.contains('drawer-collapsed');
          this._setDrawerCollapsed(!isCollapsed);
        } else {
          this.selectPrimary(primaryId);
          this._setDrawerCollapsed(false);
          btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
        }
        this.sound.playPop(1.15);
      });
    });

    // 2. Trim Submenu Tool Cards (Scissors, Trimmers, Razor)
    document.querySelectorAll('.trim-tool-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const toolId = btn.dataset.trimTool;
        this.activeTrimTool = toolId;
        this._setActiveTool(toolId);
        this.sound.playPop(1.15);
        this._syncUIState();
      });
    });

    // 3. Grow Submenu Boost Buttons
    document.getElementById('btn-grow-hair').addEventListener('click', () => {
      this._pushUndo();
      this.hair.growZone('hair', 54);
      this.santa.triggerReaction('grow', true);
      this.sound.playGrowSparkle();
      this._markActive(1400);
    });
    document.getElementById('btn-grow-beard').addEventListener('click', () => {
      this._pushUndo();
      this.hair.growZone('beard', 58);
      this.santa.triggerReaction('grow', true);
      this.sound.playGrowSparkle();
      this._markActive(1400);
    });
    document.getElementById('btn-classic-hair').addEventListener('click', () => {
      this._pushUndo();
      this.hair.resetClassic();
      this.santa.triggerReaction('reset', true);
      this.sound.playFestiveChime();
      this._markActive(1200);
      this._syncUIState();
    });

    // 4. Color Submenu Swatches, Native Picker & Quick Dye
    const swatchGrid = document.getElementById('color-swatches');
    COLOR_SWATCHES.forEach((sw) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn' + (sw.rainbow ? ' rainbow-swatch' : '');
      btn.title = sw.name;
      btn.setAttribute('aria-label', sw.name);
      if (!sw.rainbow) {
        btn.style.background = sw.hex;
      }
      if (!sw.rainbow && sw.hex === this.selectedColor.hex) {
        btn.classList.add('active');
      }
      btn.addEventListener('click', () => {
        this._setColor(sw.rainbow ? { name: sw.name, rainbow: true } : { name: sw.name, hex: sw.hex, rainbow: false });
        if (this.activeTool !== 'color') {
          this._setActiveTool('color');
        }
        this.sound.playPop(1.15);
      });
      swatchGrid.appendChild(btn);
    });

    const customInput = document.getElementById('custom-color-input');
    customInput.addEventListener('input', (e) => {
      this._setColor({ name: 'Custom Color', hex: e.target.value, rainbow: false });
      if (this.activeTool !== 'color') {
        this._setActiveTool('color');
      }
    });

    document.getElementById('btn-dye-hair').addEventListener('click', () => {
      this._pushUndo();
      this.hair.dyeZone('hair', this.selectedColor.rainbow ? 'rainbow' : this.selectedColor.rgb);
      this.santa.triggerReaction('color', true);
      this.sound.playFestiveChime();
      this._markActive(1200);
    });
    document.getElementById('btn-dye-beard').addEventListener('click', () => {
      this._pushUndo();
      this.hair.dyeZone('beard', this.selectedColor.rainbow ? 'rainbow' : this.selectedColor.rgb);
      this.santa.triggerReaction('color', true);
      this.sound.playFestiveChime();
      this._markActive(1200);
    });
    document.getElementById('btn-dye-both').addEventListener('click', () => {
      this._pushUndo();
      this.hair.dyeZone('all', this.selectedColor.rainbow ? 'rainbow' : this.selectedColor.rgb);
      this.santa.triggerReaction('color', true);
      this.sound.playFestiveChime();
      this._markActive(1200);
    });

    // 5. Dryer Submenu Strength Selection (Gentle / Breezy / Turbo)
    document.querySelectorAll('.strength-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dryerStrength = btn.dataset.dryerStrength;
        this._setActiveTool('dryer');
        this.sound.playPop(this.dryerStrength === 'high' ? 1.35 : this.dryerStrength === 'low' ? 0.95 : 1.15);
        this._syncUIState();
      });
    });

    // 6. Brush Size Pills (all submenus) & Floating Mobile S/M/L Pill
    const applyBrushSize = (sizeKey) => {
      this.brushSizeKey = sizeKey;
      document.querySelectorAll('.size-pill').forEach((b) => {
        b.classList.toggle('active', b.dataset.size === sizeKey);
      });
      document.querySelectorAll('[data-size-label]').forEach((el) => {
        el.textContent = SIZE_NAMES[sizeKey];
      });
      const mobileBtn = document.getElementById('btn-mobile-size');
      const mobileText = document.getElementById('mobile-size-text');
      if (mobileBtn) {
        mobileBtn.dataset.size = sizeKey;
        mobileBtn.setAttribute('aria-label', `Tool size: ${SIZE_NAMES[sizeKey]}`);
      }
      if (mobileText) mobileText.textContent = SIZE_SHORT[sizeKey];
    };

    document.querySelectorAll('.size-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyBrushSize(btn.dataset.size);
        this.sound.playPop(1.2);
      });
    });

    const mobileSizeBtn = document.getElementById('btn-mobile-size');
    if (mobileSizeBtn) {
      mobileSizeBtn.addEventListener('click', () => {
        const next = SIZE_ORDER[(SIZE_ORDER.indexOf(this.brushSizeKey) + 1) % SIZE_ORDER.length];
        applyBrushSize(next);
        this.sound.playPop(1.2);
      });
    }

    // 7. Decor Submenu (Eraser, Clear Decor & 12 Decorations)
    const decorEraserBtn = document.getElementById('btn-decor-eraser');
    if (decorEraserBtn) {
      decorEraserBtn.addEventListener('click', () => {
        if (this.activeTool === 'eraser' && this.activePrimary === 'decor') {
          this.decorMode = 'stamp';
          this._setActiveTool('accessory');
        } else {
          this.decorMode = 'eraser';
          this._setActiveTool('eraser');
        }
        this.sound.playPop(1.1);
        this._syncUIState();
      });
    }

    const clearStickersBtn = document.getElementById('btn-clear-stickers');
    if (clearStickersBtn) {
      clearStickersBtn.addEventListener('click', () => {
        this._pushUndo();
        this.accessories.clearStickers();
        this.sound.playErase();
        this._markActive(800);
        this._syncUIState();
      });
    }

    const stickerGrid = document.getElementById('sticker-grid');
    STICKER_ITEMS.forEach((item) => {
      const card = this._makeItemCard(item.emoji, item.name, () => {
        this.accessories.selectedStickerId = item.id;
        this.decorMode = 'stamp';
        this._setActiveTool('accessory');
        this.sound.playPop(1.3);
        this._syncUIState();
      }, item.svg, true);
      card.dataset.sticker = item.id;
      stickerGrid.appendChild(card);
    });

    // 8. Wear Submenu (Eraser, Clear Wear, Hats, Glasses & Neckwear)
    const wearEraserBtn = document.getElementById('btn-wear-eraser');
    if (wearEraserBtn) {
      wearEraserBtn.addEventListener('click', () => {
        if (this.activeTool === 'eraser' && this.activePrimary === 'wear') {
          this.wearMode = 'adjust';
          this._setActiveTool('wear');
        } else {
          this.wearMode = 'eraser';
          this._setActiveTool('eraser');
        }
        this.sound.playPop(1.1);
        this._syncUIState();
      });
    }

    const clearWearBtn = document.getElementById('btn-clear-wear');
    if (clearWearBtn) {
      clearWearBtn.addEventListener('click', () => {
        this._pushUndo();
        this.accessories.clearWearables();
        this.santa.setOutfit('classic');
        this.sound.playErase();
        this._markActive(800);
        this._syncUIState();
      });
    }

    const outfitGrid = document.getElementById('wearable-outfits');
    if (outfitGrid) {
      OUTFITS.forEach((outfit) => {
        const card = this._makeItemCard(outfit.emoji, outfit.name, () => {
          this._pushUndo();
          this.wearMode = 'adjust';
          this._setActiveTool('wear');
          const nextId = (this.santa.outfitId === outfit.id && outfit.id !== 'classic') ? 'classic' : outfit.id;
          this.santa.setOutfit(nextId);
          this.santa.triggerReaction('outfit', true);
          this.sound.playPop(nextId === 'classic' ? 0.96 : 1.12);
          for (let i = 0; i < 12; i++) {
            this.hair.spawnSparkle(260 + Math.random() * 380, 650 + Math.random() * 175);
          }
          this._markActive(1000);
          this._syncUIState();
        }, outfit.svg, true);
        card.dataset.outfit = outfit.id;
        outfitGrid.appendChild(card);
      });
    }

    const attachWearableCard = (container, item) => {
      const card = this._makeItemCard(item.emoji, item.name, () => {
        this._pushUndo();
        this.wearMode = 'adjust';
        this._setActiveTool('wear');
        const res = this.accessories.toggleWearable(item.id);
        if (res.added) {
          this.santa.triggerReaction('accessory', true);
          this.sound.playPop(1.02);
          for (let i = 0; i < 9; i++) {
            this.hair.spawnSparkle(res.x + (Math.random() - 0.5) * 130, res.y + (Math.random() - 0.5) * 55);
          }
        } else {
          this.sound.playErase();
        }
        this._markActive(1000);
        this._syncUIState();
      });
      card.dataset.wearable = item.id;
      container.appendChild(card);
    };

    const hatGrid = document.getElementById('wearable-hats');
    WEARABLE_HATS.forEach((item) => attachWearableCard(hatGrid, item));

    const glassesGrid = document.getElementById('wearable-glasses');
    WEARABLE_FACE.filter((item) => item.slot === 'glasses').forEach((item) => attachWearableCard(glassesGrid, item));

    const neckGrid = document.getElementById('wearable-neck');
    WEARABLE_FACE.filter((item) => item.slot === 'neck').forEach((item) => attachWearableCard(neckGrid, item));

    // 9. Styles Submenu (Hairstyles & Beard Styles)
    const hairGrid = document.getElementById('hair-style-grid');
    HAIR_STYLES.forEach((st) => {
      const card = this._makeItemCard(st.emoji, st.name, () => {
        this._pushUndo();
        this.hair.setHairStyle(st.id, true);
        this.santa.triggerReaction('snip', true);
        this.sound.playFestiveChime();
        this._markActive(1400);
        this._syncUIState();
      });
      card.dataset.hairStyle = st.id;
      hairGrid.appendChild(card);
    });

    const beardGrid = document.getElementById('beard-style-grid');
    BEARD_STYLES.forEach((st) => {
      const card = this._makeItemCard(st.emoji, st.name, () => {
        this._pushUndo();
        this.hair.setBeardStyle(st.id, true);
        this.santa.triggerReaction(st.id === 'shaven' ? 'shave' : 'grow', true);
        this.sound.playFestiveChime();
        this._markActive(1400);
        this._syncUIState();
      });
      card.dataset.beardStyle = st.id;
      beardGrid.appendChild(card);
    });

    // 10. Scenes Submenu (Snow toggle & 9 Backdrops)
    const sceneGrid = document.getElementById('scene-grid');
    SCENES.forEach((sc) => {
      const card = this._makeItemCard(sc.emoji, sc.name, () => {
        this.santa.setScene(sc.id);
        this.sound.playPop(1.1);
        this._markActive(1400);
        this._syncUIState();
      });
      card.dataset.scene = sc.id;
      sceneGrid.appendChild(card);
    });

    const snowBtn = document.getElementById('btn-snow-toggle');
    const iconSnowOn = document.getElementById('icon-snow-on');
    const iconSnowOff = document.getElementById('icon-snow-off');
    if (snowBtn) {
      snowBtn.addEventListener('click', () => {
        this.santa.snowEnabled = !this.santa.snowEnabled;
        if (iconSnowOn) iconSnowOn.toggleAttribute('hidden', !this.santa.snowEnabled);
        if (iconSnowOff) iconSnowOff.toggleAttribute('hidden', this.santa.snowEnabled);
        snowBtn.classList.toggle('active', this.santa.snowEnabled);
        snowBtn.setAttribute('aria-pressed', String(this.santa.snowEnabled));
        snowBtn.setAttribute('title', this.santa.snowEnabled ? 'Snow On' : 'Snow Off');
        snowBtn.setAttribute('aria-label', this.santa.snowEnabled ? 'Snow On' : 'Snow Off');
        this.sound.playPop(1.1);
        this._markActive(600);
      });
    }

    // 11. Top Bar Actions (Undo, Reset, Surprise, Sound, Selfie)
    document.getElementById('btn-undo').addEventListener('click', () => this._undo());

    document.getElementById('btn-reset').addEventListener('click', () => {
      this._pushUndo();
      this.hair.resetClassic();
      this.accessories.clearAll();
      this.santa.setOutfit('classic');
      this.santa.triggerReaction('reset', true);
      this.sound.playFestiveChime();
      this._markActive(1200);
      this._syncUIState();
    });

    const topSurpriseBtn = document.getElementById('btn-surprise-top');
    if (topSurpriseBtn) {
      topSurpriseBtn.addEventListener('click', () => {
        topSurpriseBtn.classList.remove('spinning');
        void topSurpriseBtn.offsetWidth;
        topSurpriseBtn.classList.add('spinning');
        this._surpriseSanta();
      });
    }

    const soundBtn = document.getElementById('btn-sound');
    const iconSoundOn = document.getElementById('icon-sound-on');
    const iconSoundOff = document.getElementById('icon-sound-off');
    soundBtn.addEventListener('click', () => {
      const next = !this.sound.enabled;
      this.sound.setEnabled(next);
      if (iconSoundOn) iconSoundOn.toggleAttribute('hidden', !next);
      if (iconSoundOff) iconSoundOff.toggleAttribute('hidden', next);
      soundBtn.classList.toggle('is-muted', !next);
      soundBtn.setAttribute('aria-pressed', String(next));
      soundBtn.setAttribute('aria-label', next ? 'Sound On' : 'Sound Off');
      soundBtn.setAttribute('title', next ? 'Sound On' : 'Sound Off');
      if (next) this.sound.playPop(1.2);
    });

    document.getElementById('btn-selfie').addEventListener('click', () => this._takeSelfie());

    const galleryThumbBtn = document.getElementById('btn-gallery-thumb');
    if (galleryThumbBtn) {
      galleryThumbBtn.addEventListener('click', () => {
        if (this.gallery.items.length === 0) return;
        this.sound.playPop(1.15);
        this._openGalleryAt(0);
      });
    }

    const shareBtn = document.getElementById('btn-share-selfie');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => this._shareSelfie());
    }

    const prevBtn = document.getElementById('btn-selfie-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.activeGalleryIndex > 0) {
          this.activeGalleryIndex--;
          this.sound.playPop(1.15);
          this._renderGalleryModal();
        }
      });
    }

    const nextBtn = document.getElementById('btn-selfie-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.activeGalleryIndex < this.gallery.items.length - 1) {
          this.activeGalleryIndex++;
          this.sound.playPop(1.15);
          this._renderGalleryModal();
        }
      });
    }

    const deleteSelfieBtn = document.getElementById('btn-delete-selfie');
    if (deleteSelfieBtn) {
      deleteSelfieBtn.addEventListener('click', async () => {
        const cur = this.gallery.items[this.activeGalleryIndex];
        if (!cur) return;
        await this.gallery.remove(cur.id);
        this.sound.playErase();
        this._syncGalleryBadge();
        if (this.gallery.items.length === 0) {
          document.getElementById('selfie-dialog').close();
        } else {
          this.activeGalleryIndex = Math.min(this.activeGalleryIndex, this.gallery.items.length - 1);
          this._renderGalleryModal();
        }
      });
    }

    const selfieDialog = document.getElementById('selfie-dialog');
    document.getElementById('btn-close-selfie').addEventListener('click', () => selfieDialog.close());
    document.getElementById('btn-keep-styling').addEventListener('click', () => selfieDialog.close());
    selfieDialog.addEventListener('click', (e) => {
      if (e.target === selfieDialog) selfieDialog.close();
    });

    // Keyboard shortcuts: Cmd/Ctrl+Z undo, and Left/Right arrows inside Selfie Gallery
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        this._undo();
      } else if (selfieDialog.open) {
        if (e.key === 'ArrowLeft' && this.activeGalleryIndex > 0) {
          this.activeGalleryIndex--;
          this._renderGalleryModal();
        } else if (e.key === 'ArrowRight' && this.activeGalleryIndex < this.gallery.items.length - 1) {
          this.activeGalleryIndex++;
          this._renderGalleryModal();
        }
      }
    });
  }

  _makeItemCard(emoji, name, onClick, svgMarkup = null, iconOnly = false) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item-card' + (iconOnly ? ' item-icon-only' : '');
    btn.title = name;
    btn.setAttribute('aria-label', name);
    const iconHtml = svgMarkup
      ? `<span class="item-svg" aria-hidden="true">${svgMarkup}</span>`
      : `<span class="item-emoji" aria-hidden="true">${emoji}</span>`;
    btn.innerHTML = iconOnly ? iconHtml : `${iconHtml}<span class="item-name">${name}</span>`;
    btn.addEventListener('click', onClick);
    return btn;
  }

  _setActiveTool(toolId) {
    this.activeTool = toolId;
    if (TOOL_META[toolId] && TOOL_META[toolId].isGrooming) {
      this.lastGroomingTool = toolId;
    }
    this._updateHeaderAndBanners();
  }

  selectPrimary(primaryId) {
    this.activePrimary = primaryId;

    // Activate the corresponding canvas tool for this Primary Action
    switch (primaryId) {
      case 'trim':
        this._setActiveTool(this.activeTrimTool);
        break;
      case 'grow':
        this._setActiveTool('grow');
        break;
      case 'color':
        this._setActiveTool('color');
        break;
      case 'dryer':
        this._setActiveTool('dryer');
        break;
      case 'decor':
        this._setActiveTool(this.decorMode === 'eraser' ? 'eraser' : 'accessory');
        break;
      case 'wear':
        this.wearMode = 'adjust';
        this._setActiveTool('wear');
        break;
      case 'styles':
      case 'scenes':
        // Non-brush menus: keep the user's last active grooming tool ready on the canvas!
        if (!TOOL_META[this.activeTool]?.isGrooming) {
          this._setActiveTool(this.lastGroomingTool);
        }
        break;
    }

    // Highlight active primary action & display only its contextual submenu
    document.querySelectorAll('.primary-btn').forEach((b) => {
      const isActive = b.dataset.primary === primaryId;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.submenu-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === `pane-${primaryId}`);
    });

    // Reset ribbon scroll cleanly to start when switching primary tools
    const ribbonScroll = document.getElementById('ribbon-scroll');
    if (ribbonScroll) ribbonScroll.scrollLeft = 0;
    const wearItemsScroll = document.querySelector('.wear-items-scroll');
    if (wearItemsScroll) wearItemsScroll.scrollLeft = 0;

    this._syncUIState();
    if (this._resizeCanvas) requestAnimationFrame(() => this._resizeCanvas());
  }

  _setColor(opt) {
    if (opt.rainbow) {
      this.selectedColor = { name: opt.name || 'Rainbow Magic', hex: '#ec4899', rgb: [236, 72, 153], rainbow: true };
    } else {
      this.selectedColor = { name: opt.name || 'Custom Color', hex: opt.hex, rgb: hexToRgb(opt.hex), rainbow: false };
      document.getElementById('custom-color-input').value = opt.hex;
    }

    // Dynamically tint the Color primary spray-can AND the Hair / Beard / All dye preview icons!
    const sprayBody = document.getElementById('tool-spray-body');
    if (sprayBody) {
      sprayBody.setAttribute('fill', this.selectedColor.rainbow ? 'url(#rainbow-spray-grad)' : this.selectedColor.hex);
    }
    const dyeFill = this.selectedColor.rainbow ? 'url(#dye-rainbow-grad)' : this.selectedColor.hex;
    document.querySelectorAll('.dye-preview-fill').forEach((el) => {
      el.setAttribute('fill', dyeFill);
    });

    // Highlight active swatch
    const swatchBtns = document.querySelectorAll('.swatch-btn');
    swatchBtns.forEach((btn, idx) => {
      const sw = COLOR_SWATCHES[idx];
      const match = sw.rainbow
        ? this.selectedColor.rainbow
        : (!this.selectedColor.rainbow && sw.hex.toLowerCase() === this.selectedColor.hex.toLowerCase());
      btn.classList.toggle('active', match);
    });

    this._updateHeaderAndBanners();
  }

  _updateHeaderAndBanners() {
    const badge = document.getElementById('submenu-badge');
    const title = document.getElementById('submenu-title');
    const subtitle = document.getElementById('submenu-subtitle');
    const statusPill = document.getElementById('submenu-status-pill');
    const banner = document.getElementById('tool-tip-banner');
    const mobileSizeBtn = document.getElementById('btn-mobile-size');

    const stMeta = this.accessories.getSelectedStickerMeta();
    const dryerMeta = DRYER_META[this.dryerStrength] || DRYER_META.medium;
    const toolMeta = TOOL_META[this.activeTool] || TOOL_META.scissors;

    // 1. Update primary Trim icon to reflect currently chosen trim tool
    const svgScissors = document.getElementById('primary-trim-svg-scissors');
    const svgTrimmer = document.getElementById('primary-trim-svg-trimmer');
    const svgRazor = document.getElementById('primary-trim-svg-razor');
    if (svgScissors) svgScissors.toggleAttribute('hidden', this.activeTrimTool !== 'scissors');
    if (svgTrimmer) svgTrimmer.toggleAttribute('hidden', this.activeTrimTool !== 'trimmer');
    if (svgRazor) svgRazor.toggleAttribute('hidden', this.activeTrimTool !== 'razor');

    // 2. Update primary Decor icon to chosen decoration SVG (or eraser SVG); label ALWAYS stays "Decor"!
    const primaryDecorIcon = document.getElementById('primary-decor-icon');
    if (primaryDecorIcon) {
      primaryDecorIcon.innerHTML = this.decorMode === 'eraser' ? ERASER_ICON_SVG : (stMeta.svg || stMeta.emoji);
    }

    // 3. Show/hide floating mobile S/M/L size pill strictly for brush-sized tools
    if (mobileSizeBtn) {
      mobileSizeBtn.hidden = !toolMeta.hasSize;
    }

    // 4. Show/hide contextual Eraser size rows in Decor & Wear
    const decorEraserSize = document.getElementById('decor-eraser-size-block');
    if (decorEraserSize) decorEraserSize.hidden = !(this.activePrimary === 'decor' && this.activeTool === 'eraser');
    const wearEraserSize = document.getElementById('wear-eraser-size-block');
    if (wearEraserSize) wearEraserSize.hidden = !(this.activePrimary === 'wear' && this.activeTool === 'eraser');

    // 5. Update Minimal 1-Word Submenu Header (Desktop/Tablet)
    if (badge) badge.style.background = '#ffffff';
    switch (this.activePrimary) {
      case 'trim': {
        const trimInfo = TOOL_META[this.activeTrimTool] || TOOL_META.scissors;
        if (badge) badge.textContent = trimInfo.icon;
        if (title) title.textContent = 'Trim';
        break;
      }
      case 'grow':
        if (badge) badge.textContent = '🧪';
        if (title) title.textContent = 'Grow';
        break;
      case 'color':
        if (badge) {
          badge.textContent = this.selectedColor.rainbow ? '🌈' : '';
          badge.style.background = this.selectedColor.rainbow ? '#ffffff' : this.selectedColor.hex;
        }
        if (title) title.textContent = 'Color';
        break;
      case 'dryer':
        if (badge) badge.textContent = dryerMeta.icon;
        if (title) title.textContent = 'Dryer';
        break;
      case 'decor':
        if (badge) badge.innerHTML = this.activeTool === 'eraser' ? ERASER_ICON_SVG : (stMeta.svg || stMeta.emoji);
        if (title) title.textContent = 'Decor';
        break;
      case 'wear':
        if (badge) badge.textContent = this.activeTool === 'eraser' ? '🧽' : '🎩';
        if (title) title.textContent = 'Wear';
        break;
      case 'styles':
        if (badge) badge.textContent = '💈';
        if (title) title.textContent = 'Styles';
        break;
      case 'scenes': {
        const sc = SCENES.find((s) => s.id === this.santa.sceneId) || SCENES[0];
        if (badge) badge.textContent = sc.emoji;
        if (title) title.textContent = 'Scenes';
        break;
      }
    }
  }

  _syncUIState() {
    // Trim sub-cards
    document.querySelectorAll('.trim-tool-card').forEach((el) => {
      const isActive = el.dataset.trimTool === this.activeTrimTool;
      el.classList.toggle('active', isActive);
      el.setAttribute('aria-checked', String(isActive));
    });

    // Dryer strength cards
    document.querySelectorAll('.strength-card').forEach((el) => {
      const isActive = el.dataset.dryerStrength === this.dryerStrength;
      el.classList.toggle('active', isActive);
      el.setAttribute('aria-checked', String(isActive));
    });

    // Eraser toggle buttons in Decor & Wear
    const decorEraserBtn = document.getElementById('btn-decor-eraser');
    if (decorEraserBtn) {
      const on = this.activeTool === 'eraser' && this.decorMode === 'eraser';
      decorEraserBtn.classList.toggle('active', on);
      decorEraserBtn.setAttribute('aria-pressed', String(on));
    }
    const wearEraserBtn = document.getElementById('btn-wear-eraser');
    if (wearEraserBtn) {
      const on = this.activeTool === 'eraser' && this.activePrimary === 'wear';
      wearEraserBtn.classList.toggle('active', on);
      wearEraserBtn.setAttribute('aria-pressed', String(on));
    }

    // Grids
    document.querySelectorAll('[data-hair-style]').forEach((el) => {
      el.classList.toggle('active', el.dataset.hairStyle === this.hair.hairStyleId);
    });
    document.querySelectorAll('[data-beard-style]').forEach((el) => {
      el.classList.toggle('active', el.dataset.beardStyle === this.hair.beardStyleId);
    });
    document.querySelectorAll('[data-outfit]').forEach((el) => {
      el.classList.toggle('active', el.dataset.outfit === this.santa.outfitId);
    });
    document.querySelectorAll('[data-wearable]').forEach((el) => {
      el.classList.toggle('active', this.accessories.isWearableActive(el.dataset.wearable));
    });
    document.querySelectorAll('[data-sticker]').forEach((el) => {
      const isSelected = el.dataset.sticker === this.accessories.selectedStickerId && this.decorMode !== 'eraser';
      el.classList.toggle('active', isSelected);
    });
    document.querySelectorAll('[data-scene]').forEach((el) => {
      el.classList.toggle('active', el.dataset.scene === this.santa.sceneId);
    });

    const undoBtn = document.getElementById('btn-undo');
    if (undoBtn) {
      undoBtn.disabled = this.undoStack.length === 0;
    }

    this._updateHeaderAndBanners();
  }

  // ==================== UNDO & SURPRISE ====================

  _captureState() {
    return {
      hair: this.hair.createSnapshot(),
      accessories: this.accessories.createSnapshot(),
      outfitId: this.santa.outfitId,
    };
  }

  _pushUndo(existingSnapshot = null) {
    this.undoStack.push(existingSnapshot || this._captureState());
    if (this.undoStack.length > this.maxUndo) {
      this.undoStack.shift();
    }
    this._syncUIState();
  }

  _undo() {
    if (this.undoStack.length === 0) return;
    const prev = this.undoStack.pop();
    this.hair.restoreSnapshot(prev.hair);
    this.accessories.restoreSnapshot(prev.accessories);
    if (prev.outfitId) this.santa.setOutfit(prev.outfitId);
    this.sound.playPop(0.85);
    this._markActive(1000);
    this._syncUIState();
  }

  _applyRandomLook() {
    const randPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const hairStyle = randPick(HAIR_STYLES);
    const beardStyle = randPick(BEARD_STYLES.filter((b) => b.id !== 'shaven'));

    this.hair.setHairStyle(hairStyle.id, false);
    this.hair.setBeardStyle(beardStyle.id, false);

    // Fun festive color or rainbow!
    const useRainbow = Math.random() < 0.34;
    if (useRainbow) {
      this.hair.dyeZone('all', 'rainbow');
    } else {
      const col1 = randPick(COLOR_SWATCHES.filter((c) => !c.rainbow));
      const col2 = Math.random() < 0.5 ? col1 : randPick(COLOR_SWATCHES.filter((c) => !c.rainbow));
      this.hair.dyeZone('hair', hexToRgb(col1.hex));
      this.hair.dyeZone('beard', hexToRgb(col2.hex));
    }

    // Random fun outfit, accessories + baubles in beard
    this.santa.setOutfit(randPick(OUTFITS).id);
    this.accessories.clearAll();
    if (Math.random() < 0.85) this.accessories.toggleWearable(randPick(WEARABLE_HATS).id);
    if (Math.random() < 0.8) this.accessories.toggleWearable(randPick(WEARABLE_FACE.filter((f) => f.slot === 'glasses')).id);
    if (Math.random() < 0.65) this.accessories.toggleWearable(randPick(WEARABLE_FACE.filter((f) => f.slot === 'neck')).id);

    const ornamentPool = ['bauble-red', 'bauble-gold', 'bauble-blue', 'snowflake', 'star', 'light-bulb', 'candy-cane', 'heart'];
    for (let i = 0; i < 4; i++) {
      this.accessories.addSticker(
        randPick(ornamentPool),
        355 + Math.random() * 190,
        545 + Math.random() * 135
      );
    }
  }

  _surpriseSanta() {
    if (this._surpriseTimers) {
      this._surpriseTimers.forEach((id) => clearTimeout(id));
    }
    this._pushUndo();
    this._surpriseTimers = [];
    this._markActive(2600);

    // Playful 3-step rapid slot-machine makeover shuffle followed by a grand confetti reveal!
    const shuffleSteps = [0, 110, 220];
    shuffleSteps.forEach((delay, idx) => {
      const tid = setTimeout(() => {
        this._applyRandomLook();
        this.sound.playPop(1.0 + idx * 0.18);
        for (let i = 0; i < 10; i++) {
          this.hair.spawnSparkle(450 + (Math.random() - 0.5) * 320, 420 + (Math.random() - 0.5) * 320);
        }
        this._syncUIState();
      }, delay);
      this._surpriseTimers.push(tid);
    });

    // Grand reveal at 340ms: big Ta-Da leap, huge confetti explosion, triumphant fanfare!
    const revealId = setTimeout(() => {
      this._applyRandomLook();
      this.santa.triggerSurpriseCelebrate();
      this.hair.spawnConfettiBurst(450, 390, 76);
      this.sound.playSurpriseFanfare();
      this._syncUIState();
    }, 340);
    this._surpriseTimers.push(revealId);
  }

  // ==================== CANVAS RESIZING & POINTER MAPPING ====================

  _initCanvasResize() {
    const resize = () => {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      // Smart DPR cap (1.5x max) slashes GPU pixel fill-rate by ~44% on 2x/3x Retina displays while staying crisp!
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_CANVAS_DPR);
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      const pixelW = Math.round(w * dpr);
      const pixelH = Math.round(h * dpr);

      if (this.canvas.width !== pixelW || this.canvas.height !== pixelH) {
        this.canvas.width = pixelW;
        this.canvas.height = pixelH;
      }

      // Responsive full-bleed hero framing:
      // Santa fills the generous unobstructed space above the Bottom Ribbon Deck on both Desktop & Phone!
      const deckEl = document.getElementById('studio-deck');
      const deckRect = deckEl ? deckEl.getBoundingClientRect() : null;
      const isPhone = w <= 780;
      const deckReserve = deckRect ? Math.max(58, Math.round(h - deckRect.top)) : (isPhone ? 114 : 122);
      const studioShell = document.getElementById('studio-main');
      if (studioShell && deckRect) {
        studioShell.style.setProperty('--deck-h', `${Math.round(deckRect.height)}px`);
      }
      const topSafe = isPhone ? 46 : 16;
      const usableH = Math.max(240, h - deckReserve - topSafe);

      const isPortrait = h > w * 0.95 && w < 640;
      const fitW = isPortrait ? 530 : 740;
      const fitH = isPortrait ? 730 : 710;
      let scale = Math.min(w / fitW, usableH / fitH);

      // Center Santa's face/beard cleanly in the unobstructed hero zone
      const heroCenterY = topSafe + usableH * 0.49;
      let offsetY = heroCenterY - 435 * scale;

      // Ensure Santa's coat extends cleanly down behind the bottom deck on ultra-tall phones (never floating in mid-air)
      const minBottomReach = (h - deckReserve) + 14;
      if (offsetY + 912 * scale < minBottomReach) {
        offsetY = minBottomReach - 912 * scale;
      }

      this.view = {
        width: w,
        height: h,
        dpr,
        scale,
        offsetX: (w - 900 * scale) / 2,
        offsetY,
      };
      this._perfStats.dpr = dpr;
      this._perfStats.canvasWidth = pixelW;
      this._perfStats.canvasHeight = pixelH;
      this._perfStats.canvasPixels = pixelW * pixelH;
      this._markActive(600);
    };

    this._resizeCanvas = resize;
    const ro = new ResizeObserver(resize);
    ro.observe(this.canvas.parentElement);
    const deckEl = document.getElementById('studio-deck');
    if (deckEl) ro.observe(deckEl);
    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(resize);
  }

  _clientToStage(clientX, clientY, pointerType) {
    const rect = this.canvas.getBoundingClientRect();
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    const sx = (cx - this.view.offsetX) / this.view.scale;
    let sy = (cy - this.view.offsetY) / this.view.scale;

    // Slight ergonomic offset for touch fingers on grooming tools so kids see the blades clearly
    if (pointerType === 'touch' && this.activeTool !== 'accessory' && this.activeTool !== 'wear') {
      sy -= 24;
    }
    return { x: sx, y: sy };
  }

  _initPointerEvents() {
    const canvas = this.canvas;

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.sound.ensureContext();
      canvas.setPointerCapture(e.pointerId);

      const pt = this._clientToStage(e.clientX, e.clientY, e.pointerType);
      this.pointer.inside = true;
      this.pointer.down = true;
      this.pointer.id = e.pointerId;
      this.pointer.type = e.pointerType;
      this.pointer.x = pt.x;
      this.pointer.y = pt.y;
      this.pointer.prevX = pt.x;
      this.pointer.prevY = pt.y;
      this.pointer.strokeModified = false;
      this.pointer.pendingSnapshot = this._captureState();
      this.pointer.draggingItem = null;
      this._markActive(1400);

      this.santa.setLookTarget(pt.x, pt.y);

      const offsetY = this.santa.getIdleOffsetY(this.elapsed);

      // Cute interactive cherry-nose boop! (unless placing a sticker directly on his nose or erasing)
      const distNose = Math.hypot(pt.x - SANTA_GEO.noseX, (pt.y - offsetY) - SANTA_GEO.noseY);
      if (distNose < 28 && this.activeTool !== 'accessory' && this.activeTool !== 'eraser') {
        this.santa.triggerReaction('boop', true);
        this.sound.playPop(1.45);
        for (let i = 0; i < 8; i++) {
          this.hair.spawnSparkle(pt.x + (Math.random() - 0.5) * 40, pt.y + (Math.random() - 0.5) * 40, [255, 130, 145]);
        }
      }

      // Wear mode: smoothly drag/reposition any equipped hat, glasses, scarf, or sticker without cutting hair!
      if (this.activeTool === 'wear') {
        const hit = this.accessories.hitTestItem(pt.x, pt.y, offsetY);
        if (hit) {
          this.pointer.draggingItem = {
            kind: hit.kind,
            item: hit.item,
            dx: hit.item.x - pt.x,
            dy: (hit.item.y + offsetY) - pt.y,
          };
          this.sound.playPop(1.25);
        }
        return;
      }

      if (this.activeTool === 'accessory') {
        // Either grab an existing sticker/wearable to move it, or start placing/sprinkling decorations!
        const hit = this.accessories.hitTestItem(pt.x, pt.y, offsetY);
        if (hit) {
          this.pointer.draggingItem = {
            kind: hit.kind,
            item: hit.item,
            dx: hit.item.x - pt.x,
            dy: (hit.item.y + offsetY) - pt.y,
          };
          this.sound.playPop(1.25);
        } else {
          this.pointer.decorHoldCount = 0;
          this._placeDecorAt(pt.x, pt.y, offsetY, false);
        }
        return;
      }

      // Immediately apply grooming or eraser tool at tap point!
      this._applyActiveToolAt(pt.x, pt.y, 0, 0, offsetY);
    });

    canvas.addEventListener('pointermove', (e) => {
      const pt = this._clientToStage(e.clientX, e.clientY, e.pointerType);
      this.pointer.inside = true;
      this.pointer.type = e.pointerType;
      const dx = pt.x - this.pointer.x;
      const dy = pt.y - this.pointer.y;
      this.pointer.prevX = this.pointer.x;
      this.pointer.prevY = this.pointer.y;
      this.pointer.x = pt.x;
      this.pointer.y = pt.y;

      this.santa.setLookTarget(pt.x, pt.y);
      this._markActive(this.pointer.down ? 1200 : 450);

      if (!this.pointer.down || e.pointerId !== this.pointer.id) return;
      e.preventDefault();

      const offsetY = this.santa.getIdleOffsetY(this.elapsed);

      if (this.activeTool === 'wear' || this.activeTool === 'accessory') {
        if (this.pointer.draggingItem) {
          const d = this.pointer.draggingItem;
          d.item.x = pt.x + d.dx;
          d.item.y = pt.y + d.dy - offsetY;
          this.pointer.strokeModified = true;
        } else if (this.activeTool === 'accessory') {
          // While holding & dragging across Santa, sprinkle fresh decor smoothly without piling on one spot!
          const distFromLast = Math.hypot(pt.x - (this.pointer.lastDecorX || 0), pt.y - (this.pointer.lastDecorY || 0));
          if (distFromLast >= 44) {
            this._placeDecorAt(pt.x, pt.y, offsetY, false);
          }
        }
        return;
      }

      // Interpolate along fast drags so scissors/eraser never skip gaps!
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.min(8, Math.ceil(dist / 14)));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const ix = this.pointer.prevX + dx * t;
        const iy = this.pointer.prevY + dy * t;
        this._applyActiveToolAt(ix, iy, dx, dy, offsetY);
      }
    });

    const endStroke = (e) => {
      if (this.pointer.down && e.pointerId === this.pointer.id) {
        if (this.pointer.strokeModified && this.pointer.pendingSnapshot) {
          this._pushUndo(this.pointer.pendingSnapshot);
        }
        this.pointer.down = false;
        this.pointer.id = null;
        this.pointer.draggingItem = null;
        this.pointer.pendingSnapshot = null;
        this.pointer.strokeModified = false;
        if (e.pointerType === 'touch') {
          this.pointer.inside = false;
        }
      }
    };

    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
    canvas.addEventListener('pointerleave', () => {
      if (!this.pointer.down) this.pointer.inside = false;
    });
  }

  // Places a decor item (or scatters non-overlapping nearby items when holding down in one spot!)
  _placeDecorAt(x, y, offsetY, scatter = false) {
    let placeX = x;
    let placeY = y - offsetY;

    if (scatter) {
      const count = this.pointer.decorHoldCount || 1;
      const minSpacing = 36;
      const baseSpread = Math.min(125, 38 + count * 10);
      let bestX = placeX;
      let bestY = placeY;
      let bestMinDist = -1;

      // Try 14 candidate points around the cursor to find an open, natural non-overlapping spot!
      for (let attempt = 0; attempt < 14; attempt++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 26 + Math.random() * baseSpread;
        const cx = Math.max(70, Math.min(830, x + Math.cos(ang) * rad));
        const cy = Math.max(70, Math.min(830, (y - offsetY) + Math.sin(ang) * rad));

        let nearest = Infinity;
        const existing = this.accessories.stickers;
        for (let i = Math.max(0, existing.length - 30); i < existing.length; i++) {
          const d = Math.hypot(existing[i].x - cx, existing[i].y - cy);
          if (d < nearest) nearest = d;
        }
        if (nearest >= minSpacing) {
          bestX = cx;
          bestY = cy;
          bestMinDist = nearest;
          break;
        }
        if (nearest > bestMinDist) {
          bestMinDist = nearest;
          bestX = cx;
          bestY = cy;
        }
      }
      placeX = bestX;
      placeY = bestY;
    }

    this.accessories.addSticker(this.accessories.selectedStickerId, placeX, placeY);
    this.pointer.strokeModified = true;
    this.pointer.lastDecorAt = performance.now();
    this.pointer.lastDecorX = placeX;
    this.pointer.lastDecorY = placeY + offsetY;
    this.pointer.decorHoldCount = (this.pointer.decorHoldCount || 0) + 1;

    this.santa.triggerReaction('accessory');
    this.sound.playPop(0.95 + Math.min(0.45, (this.pointer.decorHoldCount % 6) * 0.08));
    for (let i = 0; i < 6; i++) {
      this.hair.spawnSparkle(placeX + (Math.random() - 0.5) * 40, placeY + offsetY + (Math.random() - 0.5) * 40);
    }
  }

  _applyActiveToolAt(x, y, dx, dy, offsetY) {
    const radius = BRUSH_RADII[this.brushSizeKey] || 46;

    if (this.activeTool === 'eraser') {
      const removed = this.accessories.eraseAt(x, y, radius * 0.85, offsetY);
      if (removed.length > 0) {
        this.pointer.strokeModified = true;
        this.sound.playErase();
        for (const pt of removed) {
          for (let i = 0; i < 12; i++) {
            this.hair.spawnSparkle(pt.x + (Math.random() - 0.5) * 60, pt.y + (Math.random() - 0.5) * 60, [251, 113, 133]);
          }
        }
        this._syncUIState();
      }
      return;
    }

    const res = this.hair.applyTool(
      this.activeTool,
      x,
      y,
      dx,
      dy,
      radius,
      this.selectedColor,
      offsetY,
      this.dryerStrength
    );

    if (this.activeTool === 'scissors') {
      this.pointer.snipAnim = 1;
      if (res.affected) {
        this.pointer.strokeModified = true;
        this.sound.playSnip();
        this.santa.triggerReaction('snip');
      }
    } else if (this.activeTool === 'trimmer') {
      this.sound.playTrimBuzz();
      if (res.affected) {
        this.pointer.strokeModified = true;
        this.santa.triggerReaction('trim');
      }
    } else if (this.activeTool === 'razor') {
      this.sound.playShave();
      if (res.affected) {
        this.pointer.strokeModified = true;
        this.santa.triggerReaction('shave');
      }
    } else if (this.activeTool === 'grow') {
      this.sound.playGrowSparkle();
      if (res.affected) {
        this.pointer.strokeModified = true;
        this.santa.triggerReaction('grow');
      }
    } else if (this.activeTool === 'color') {
      this.sound.playSpray();
      if (res.affected) {
        this.pointer.strokeModified = true;
        this.santa.triggerReaction('color');
      }
    } else if (this.activeTool === 'dryer') {
      this.sound.playDryer();
      if (res.affected) {
        this.pointer.strokeModified = true;
        this.santa.triggerReaction('dryer');
      }
    }
  }

  // ==================== SELFIE PHOTO BOOTH & NATIVE SHARE ====================

  _takeSelfie() {
    this.sound.playSelfieShutter();
    this.santa.triggerReaction('excited', false);

    // Trigger bright white camera flash
    const flash = document.getElementById('camera-flash');
    flash.classList.add('flashing');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => flash.classList.remove('flashing'));
    });

    // Render crisp branded Polaroid PNG (960 x 1110) so shared/saved photos clearly showcase Santa's Salon!
    const W = 960;
    const H = 1110;
    const PAD = 30;
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');

    // 1. Warm snow-cream Polaroid card background + subtle gold frame trim
    octx.fillStyle = '#fffdf8';
    octx.fillRect(0, 0, W, H);
    octx.strokeStyle = '#eadbc0';
    octx.lineWidth = 6;
    octx.strokeRect(3, 3, W - 6, H - 6);

    // 2. Clipped 900x900 Santa portrait inside rounded Polaroid window
    octx.save();
    octx.beginPath();
    octx.roundRect(PAD, PAD, 900, 900, 22);
    octx.clip();
    octx.translate(PAD, PAD);
    this._renderSceneToContext(octx, this.elapsed, false);
    octx.restore();

    // Subtle crisp frame stroke around photo window
    octx.strokeStyle = 'rgba(180, 145, 95, 0.35)';
    octx.lineWidth = 3;
    octx.beginPath();
    octx.roundRect(PAD, PAD, 900, 900, 22);
    octx.stroke();

    // 3. Branded Polaroid Footer: Illustrated App Icon + Two-Tone Santa's Salon Wordmark + Playable URL!
    const footerY = PAD + 900; // 930
    const footerCenterY = footerY + (H - footerY) / 2; // 1020

    // Measure wordmark so icon + wordmark lockup centers gracefully
    const fontFamily = '"Fredoka", "Avenir Next Rounded", "SF Pro Rounded", "Nunito", ui-rounded, sans-serif';
    octx.font = `900 50px ${fontFamily}`;
    const santaW = octx.measureText("Santa's ").width;
    const salonW = octx.measureText('Salon').width;
    const sparkleW = 30;
    const textBlockW = Math.max(santaW + salonW + sparkleW, 385);
    const iconSize = 94;
    const lockupGap = 24;
    const totalW = iconSize + lockupGap + textBlockW;
    const startX = (W - totalW) / 2;
    const iconY = footerCenterY - iconSize / 2;

    // App Icon Badge
    octx.save();
    octx.beginPath();
    octx.roundRect(startX, iconY, iconSize, iconSize, 22);
    octx.clip();
    if (this._brandIconImg && this._brandIconImg.complete && this._brandIconImg.naturalWidth > 0) {
      octx.drawImage(this._brandIconImg, startX, iconY, iconSize, iconSize);
    } else {
      octx.fillStyle = '#133d58';
      octx.fillRect(startX, iconY, iconSize, iconSize);
    }
    octx.restore();

    octx.strokeStyle = '#f5b727';
    octx.lineWidth = 4;
    octx.beginPath();
    octx.roundRect(startX, iconY, iconSize, iconSize, 22);
    octx.stroke();

    // Two-Tone Wordmark ("Santa's" in candy red + "Salon" in pine green + golden sparkle!)
    const textX = startX + iconSize + lockupGap;
    const titleY = footerCenterY - 12;
    octx.textAlign = 'left';
    octx.textBaseline = 'middle';
    octx.font = `900 50px ${fontFamily}`;
    octx.fillStyle = '#d92d3a';
    octx.fillText("Santa's ", textX, titleY);
    octx.fillStyle = '#1f8a5b';
    octx.fillText('Salon', textX + santaW, titleY);

    // Golden 4-point sparkle beside Salon
    const spX = textX + santaW + salonW + 18;
    const spY = titleY - 14;
    octx.fillStyle = '#f5b727';
    octx.beginPath();
    octx.moveTo(spX, spY - 14);
    octx.quadraticCurveTo(spX, spY, spX + 14, spY);
    octx.quadraticCurveTo(spX, spY, spX, spY + 14);
    octx.quadraticCurveTo(spX, spY, spX - 14, spY);
    octx.quadraticCurveTo(spX, spY, spX, spY - 14);
    octx.fill();

    // Shareable Site URL underneath so friends/family know right where it was made!
    const isLocal = !window.location.hostname || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const displayUrl = isLocal
      ? 'myromes.github.io/santa-salon'
      : `${window.location.host}${window.location.pathname}`.replace(/\/$/, '');
    octx.font = `700 24px ${fontFamily}`;
    octx.fillStyle = '#64748b';
    octx.fillText(displayUrl, textX, footerCenterY + 30);

    const dataUrl = off.toDataURL('image/png');
    const finishAdd = async (blob) => {
      await this.gallery.add(blob, dataUrl);
      this._syncGalleryBadge();
      this._openGalleryAt(0);
    };

    if (typeof off.toBlob === 'function') {
      off.toBlob((blob) => {
        finishAdd(blob);
      }, 'image/png');
    } else {
      finishAdd(null);
    }
  }

  _syncGalleryBadge() {
    const btn = document.getElementById('btn-gallery-thumb');
    const img = document.getElementById('gallery-thumb-img');
    const badge = document.getElementById('gallery-count-badge');
    if (!btn) return;

    const count = this.gallery.items.length;
    if (count === 0) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    if (img) img.src = this.gallery.items[0].url;
    if (badge) badge.textContent = String(count);
  }

  _openGalleryAt(index = 0) {
    if (this.gallery.items.length === 0) return;
    this.activeGalleryIndex = Math.max(0, Math.min(index, this.gallery.items.length - 1));
    this._renderGalleryModal();

    const dialog = document.getElementById('selfie-dialog');
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
  }

  _renderGalleryModal() {
    const items = this.gallery.items;
    const cur = items[this.activeGalleryIndex];
    if (!cur) return;

    const previewImg = document.getElementById('selfie-preview-img');
    const downloadLink = document.getElementById('btn-download-selfie');
    const shareLabel = document.getElementById('share-btn-label');
    const counter = document.getElementById('selfie-counter');
    const prevBtn = document.getElementById('btn-selfie-prev');
    const nextBtn = document.getElementById('btn-selfie-next');
    const deleteBtn = document.getElementById('btn-delete-selfie');
    const filmstrip = document.getElementById('selfie-filmstrip');

    if (previewImg) previewImg.src = cur.url;
    if (downloadLink) {
      downloadLink.href = cur.url;
      downloadLink.download = `santas-salon-selfie-${items.length - this.activeGalleryIndex}.png`;
    }
    if (shareLabel) shareLabel.textContent = 'Share';
    if (deleteBtn) deleteBtn.hidden = false;

    const hasMultiple = items.length > 1;
    if (counter) {
      counter.hidden = !hasMultiple;
      counter.textContent = `${this.activeGalleryIndex + 1} / ${items.length}`;
    }
    if (prevBtn) {
      prevBtn.hidden = !hasMultiple;
      prevBtn.disabled = this.activeGalleryIndex <= 0;
    }
    if (nextBtn) {
      nextBtn.hidden = !hasMultiple;
      nextBtn.disabled = this.activeGalleryIndex >= items.length - 1;
    }

    if (filmstrip) {
      filmstrip.hidden = !hasMultiple;
      if (hasMultiple) {
        filmstrip.innerHTML = '';
        items.forEach((item, idx) => {
          const thumbBtn = document.createElement('button');
          thumbBtn.type = 'button';
          thumbBtn.className = 'filmstrip-thumb' + (idx === this.activeGalleryIndex ? ' active' : '');
          thumbBtn.setAttribute('aria-label', `Selfie ${idx + 1}`);
          thumbBtn.setAttribute('aria-current', idx === this.activeGalleryIndex ? 'true' : 'false');
          const img = document.createElement('img');
          img.src = item.url;
          img.alt = '';
          thumbBtn.appendChild(img);
          thumbBtn.addEventListener('click', () => {
            this.activeGalleryIndex = idx;
            this.sound.playPop(1.2);
            this._renderGalleryModal();
          });
          filmstrip.appendChild(thumbBtn);
        });
        const activeThumb = filmstrip.children[this.activeGalleryIndex];
        if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
          activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
        }
      }
    }
  }

  async _shareSelfie() {
    const cur = this.gallery.items[this.activeGalleryIndex];
    if (!cur) return;

    const shareLabel = document.getElementById('share-btn-label');
    const flashLabel = (msg) => {
      if (!shareLabel) return;
      shareLabel.textContent = msg;
      setTimeout(() => {
        if (shareLabel) shareLabel.textContent = 'Share';
      }, 1800);
    };

    const shareUrl = 'https://myromes.github.io/santa-salon/';
    const shareTitle = "Santa's Salon";
    const shareText = "Look at my Santa makeover! Make yours at Santa's Salon:";

    try {
      let blob = cur.blob;
      if (!blob && cur.url) {
        const res = await fetch(cur.url);
        blob = await res.blob();
        cur.blob = blob;
      }

      // 1. Best path: Native Device Share Sheet with the Polaroid PNG image attached (iOS, Android, Safari)!
      if (blob && typeof File !== 'undefined' && navigator.share) {
        const file = new File([blob], 'santas-salon-selfie.png', { type: 'image/png' });
        if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: shareTitle,
            text: shareText,
          });
          this.sound.playPop(1.2);
          flashLabel('Shared!');
          return;
        }
      }

      // 2. Fallback: Native Share Sheet with link & title
      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        this.sound.playPop(1.2);
        flashLabel('Shared!');
        return;
      }

      // 3. Desktop fallback: Copy Polaroid PNG directly to clipboard
      if (blob && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        this.sound.playPop(1.2);
        flashLabel('Copied!');
        return;
      }

      // 4. Final fallback: Trigger Save download
      const dl = document.getElementById('btn-download-selfie');
      if (dl) dl.click();
      flashLabel('Saved!');
    } catch (err) {
      // User dismissed native share sheet cleanly — no error needed
      if (err && err.name === 'AbortError') return;
      const dl = document.getElementById('btn-download-selfie');
      if (dl) dl.click();
      flashLabel('Saved!');
    }
  }

  // ==================== RENDERING & ANIMATION LOOP ====================

  _renderSceneToContext(ctx, time, includeCursor = true) {
    const pose = this.santa.getCharacterPose(time);

    // Layer 0: Festive North Pole Scene Backdrop
    this.santa.drawBackdrop(ctx, time);

    // Animated Santa Character Group (dances in Disco, shivers in Blizzard, floats in Space, leaps on Surprise!)
    ctx.save();
    ctx.translate(450 + pose.dx, 480 + pose.dy);
    ctx.rotate(pose.rot);
    ctx.scale(pose.scale, pose.scale);
    ctx.translate(-450, -480);

    // Layer 1: Back Hair
    this.hair.drawLayer(ctx, 'back', 0);

    // Layer 2: Santa's Red Velvet Coat, Fur Collar, Neck, Ears, Rosy Head
    this.santa.drawBodyAndHeadBase(ctx, 0);

    // Layer 3: Expressive Animated Eyes, Eyebrows & Mouth
    this.santa.drawFacialFeatures(ctx, 0, time);

    // Layer 4: Front Beard Strands, Mustache Strands, Cherry Nose & Scalp Hair Strands
    this.hair.drawLayer(ctx, 'beard', 0);
    this.hair.drawLayer(ctx, 'mustache', 0);
    this.santa.drawCherryNose(ctx, 0);
    this.hair.drawLayer(ctx, 'hair', 0);

    // Layer 5: Wearables (Hats, Glasses, Scarf/Bowtie) & Free-Placed Ornaments/Stickers
    this.accessories.draw(ctx, 0, time);
    ctx.restore();

    // Layer 6: Foreground Scene Atmosphere (Blizzard Snow Gusts, Disco Sparkles) & Active FX (Confetti, Bubbles, Clippings)
    this.santa.drawForegroundAtmosphere(ctx, time);
    this.hair.drawEffects(ctx);

    // Layer 7: Cute Speech Bubble
    this.santa.drawSpeechBubble(ctx);

    // Layer 8: Animated Interactive Tool Cursor
    if (includeCursor && this.pointer.inside) {
      this._drawToolCursor(ctx, time);
    }
  }

  _drawToolCursor(ctx, time) {
    const { x, y, down } = this.pointer;
    const radius = BRUSH_RADII[this.brushSizeKey] || 46;

    ctx.save();
    ctx.translate(x, y);

    // Soft target radius ring for brush/cutting/eraser tools
    if (this.activeTool !== 'accessory' && this.activeTool !== 'wear') {
      ctx.strokeStyle = this.activeTool === 'eraser'
        ? 'rgba(251, 113, 133, 0.85)'
        : this.activeTool === 'grow'
          ? 'rgba(74, 222, 128, 0.85)'
          : 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 2.8;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.85, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw lively tool illustration at cursor
    switch (this.activeTool) {
      case 'scissors': {
        const openAngle = down ? 0.08 + Math.abs(Math.sin(time * 28)) * 0.42 : 0.36;
        ctx.rotate(-0.55);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.save();
        ctx.rotate(openAngle);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-42, -16);
        ctx.stroke();
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(20, 8, 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.rotate(-openAngle);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-42, 16);
        ctx.stroke();
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(20, -8, 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'trimmer': {
        const vibX = down ? (Math.random() - 0.5) * 4.5 : 0;
        const vibY = down ? (Math.random() - 0.5) * 4.5 : 0;
        ctx.translate(vibX, vibY);
        ctx.rotate(-0.35);
        ctx.fillStyle = '#cbd5e1';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-24, -18, 48, 16, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#2563eb';
        ctx.strokeStyle = '#1e3a8a';
        ctx.beginPath();
        ctx.roundRect(-20, -4, 40, 54, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.roundRect(-7, 10, 14, 22, 6);
        ctx.fill();
        break;
      }

      case 'razor': {
        ctx.rotate(-0.3);
        ctx.fillStyle = '#e2e8f0';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-30, -12, 60, 18, 6);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#64748b';
        ctx.beginPath();
        ctx.moveTo(-22, -3);
        ctx.lineTo(22, -3);
        ctx.stroke();
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#991b1b';
        ctx.beginPath();
        ctx.roundRect(-7, 6, 14, 48, 7);
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'grow': {
        ctx.rotate(-0.28);
        ctx.fillStyle = '#22c55e';
        ctx.strokeStyle = '#15803d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(12, 20, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(4, -12, 16, 14);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✨', 12, 20);
        break;
      }

      case 'color': {
        ctx.rotate(-0.32);
        const bodyCol = this.selectedColor.rainbow
          ? `hsl(${Math.round(time * 180) % 360}, 92%, 56%)`
          : this.selectedColor.hex;
        ctx.fillStyle = bodyCol;
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-14, 0, 32, 46, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.roundRect(-8, -14, 20, 14, 4);
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'dryer': {
        const shake = down ? (this.dryerStrength === 'high' ? 4.2 : this.dryerStrength === 'low' ? 1.0 : 2.2) : 0;
        if (shake > 0) {
          ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
        }
        // Aim dryer nozzle directly toward Santa's face center (450, 445) like a real handheld fan!
        const aimAng = Math.atan2(445 - y, 450 - x);
        ctx.rotate(aimAng);
        // Flip vertically when aiming left so the dryer handle always hangs naturally downward!
        if (Math.cos(aimAng) < 0) {
          ctx.scale(1, -1);
        }
        // Barrel pointing forward (+X toward Santa's face!)
        ctx.fillStyle = this.dryerStrength === 'high' ? '#9333ea' : '#a855f7';
        ctx.strokeStyle = '#581c87';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-40, -15, 56, 28, 12);
        ctx.fill();
        ctx.stroke();
        // Nozzle lip
        ctx.fillStyle = '#581c87';
        ctx.beginPath();
        ctx.roundRect(12, -13, 8, 24, 3);
        ctx.fill();
        // Handle hanging downward
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.roundRect(-30, 11, 18, 34, 8);
        ctx.fill();
        ctx.stroke();
        // Wind puffs shooting straight out of the nozzle toward Santa's face when clicked/held!
        if (down) {
          ctx.strokeStyle = this.dryerStrength === 'high' ? '#fde047' : '#bae6fd';
          ctx.lineWidth = this.dryerStrength === 'high' ? 3.6 : 2.6;
          ctx.lineCap = 'round';
          const lines = this.dryerStrength === 'high' ? 3 : this.dryerStrength === 'low' ? 1 : 2;
          const streamLen = this.dryerStrength === 'high' ? 28 : this.dryerStrength === 'low' ? 12 : 19;
          for (let i = 0; i < lines; i++) {
            const ly = (i - (lines - 1) / 2) * 8;
            ctx.beginPath();
            ctx.moveTo(24, ly);
            ctx.lineTo(24 + streamLen, ly);
            ctx.stroke();
          }
        }
        break;
      }

      case 'accessory': {
        // Show a soft live ghost preview of the EXACT currently selected decoration right under the cursor!
        const hoveringItem = this.pointer.draggingItem || this.accessories.hitTestItem(x, y, 0);
        if (hoveringItem) {
          ctx.strokeStyle = '#38bdf8';
          ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          this.accessories.drawStickerPreview(ctx, 0, 0, time);
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.9)';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.arc(0, 0, 28, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        break;
      }

      case 'wear': {
        const hoveringItem = this.pointer.draggingItem || this.accessories.hitTestItem(x, y, 0);
        if (hoveringItem) {
          ctx.strokeStyle = '#38bdf8';
          ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, 28, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = '20px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(down ? '✊' : '✋', 0, 1);
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }

      case 'eraser': {
        ctx.rotate(-0.45);
        ctx.fillStyle = '#fb7185';
        ctx.strokeStyle = '#9f1239';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-24, -14, 48, 28, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff1f2';
        ctx.fillRect(-4, -14, 18, 28);
        break;
      }
    }

    ctx.restore();
  }

  _isHighActivity(now) {
    if (this.pointer.down || now < this._activeUntil) return true;
    const sc = this.santa.sceneId;
    if (sc === 'blizzard' || sc === 'disco') return true;
    if (this.santa.surpriseAnim > 0 || this.santa.chuckleBounce > 0 || this.santa.blinkAmount > 0) return true;
    if (this.hair.hasActiveFX() || !this.hair.isSettled) return true;
    if (this.accessories.hasActivePopAnim()) return true;
    return false;
  }

  _loop(now) {
    this._rafId = null;
    if (this._paused) return;

    // Schedule next tick first so exceptions or timing never stall the loop
    this._scheduleFrame();

    // Smart adaptive frame pacing:
    // - Caps 120Hz ProMotion displays to 60fps during active interaction / high-motion scenes
    // - Smoothly drops to 30fps during calm idle periods to cut CPU/GPU & battery drain in half!
    const highActivity = this._isHighActivity(now);
    const minInterval = highActivity ? ACTIVE_FRAME_MIN_MS : IDLE_FRAME_MIN_MS;
    if (this._lastRenderTime > 0 && now - this._lastRenderTime < minInterval) {
      this._perfStats.skippedRafTicks++;
      return;
    }

    const workStart = performance.now();
    this._lastRenderTime = now;

    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.elapsed += dt;

    // Continuous hold actions (even without moving the mouse or finger!):
    // 1. Blow Dryer acts like a real fan continuously blowing toward Santa's face while held!
    // 2. Decor sprinkles non-overlapping decorations continuously while held!
    if (this.pointer.down) {
      const idleOffsetY = this.santa.getIdleOffsetY(this.elapsed);
      if (this.activeTool === 'dryer') {
        this._applyActiveToolAt(this.pointer.x, this.pointer.y, 0, 0, idleOffsetY);
      } else if (this.activeTool === 'accessory' && !this.pointer.draggingItem) {
        if (now - (this.pointer.lastDecorAt || 0) >= 165) {
          this._placeDecorAt(this.pointer.x, this.pointer.y, idleOffsetY, true);
        }
      }
    }

    // Update simulations (pass active sceneId so Blizzard whips hair, Space floats hair in zero-G, Disco bounces hair!)
    this.santa.update(dt, this.elapsed);
    this.hair.update(dt, this.elapsed, this.santa.sceneId);
    this.accessories.update(dt);

    // Render full stage (opaque canvas with full-bleed cover-scaled backdrop — no clearRect needed!)
    const ctx = this.ctx;
    const { width, height, dpr, scale, offsetX, offsetY } = this.view;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Single pass cover-scaled backdrop (cached static backdrop blit + lightweight animated elements)
    ctx.save();
    const coverScale = Math.max(width / 900, height / 900);
    const covX = (width - 900 * coverScale) / 2;
    const covY = (height - 900 * coverScale) / 2;
    ctx.translate(covX, covY);
    ctx.scale(coverScale, coverScale);
    this.santa.drawBackdrop(ctx, this.elapsed);
    ctx.restore();

    // Render Santa, hair, accessories & cursor cleanly centered in 900x900 fit space
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    const pose = this.santa.getCharacterPose(this.elapsed);
    ctx.save();
    ctx.translate(450 + pose.dx, 480 + pose.dy);
    ctx.rotate(pose.rot);
    ctx.scale(pose.scale, pose.scale);
    ctx.translate(-450, -480);

    this.hair.drawLayer(ctx, 'back', 0);
    this.santa.drawBodyAndHeadBase(ctx, 0);
    this.santa.drawFacialFeatures(ctx, 0, this.elapsed);
    this.hair.drawLayer(ctx, 'beard', 0);
    this.hair.drawLayer(ctx, 'mustache', 0);
    this.santa.drawCherryNose(ctx, 0);
    this.hair.drawLayer(ctx, 'hair', 0);
    this.accessories.draw(ctx, 0, this.elapsed);
    ctx.restore();

    this.santa.drawForegroundAtmosphere(ctx, this.elapsed);
    this.hair.drawEffects(ctx);
    this.santa.drawSpeechBubble(ctx);

    if (this.pointer.inside) {
      this._drawToolCursor(ctx, this.elapsed);
    }

    ctx.restore();

    // Update lightweight performance telemetry (zero allocations)
    const frameCpuMs = performance.now() - workStart;
    this._perfFrameCount++;
    this._perfWorkMsAccum += frameCpuMs;
    this._perfStats.renderedFrames++;
    this._perfStats.lastFrameCpuMs = Math.round(frameCpuMs * 100) / 100;
    this._perfStats.targetFps = highActivity ? 60 : 30;
    this._perfStats.mode = highActivity ? 'active-60' : 'idle-30';
    this._perfStats.hairSettled = this.hair.isSettled;
    this._perfStats.strandCount = this.hair.strands.length;

    const windowElapsed = now - this._perfWindowStart;
    if (windowElapsed >= 1000) {
      this._perfStats.fps = Math.round((this._perfFrameCount * 1000) / windowElapsed);
      this._perfStats.avgFrameCpuMs = Math.round((this._perfWorkMsAccum / this._perfFrameCount) * 100) / 100;
      this._perfWindowStart = now;
      this._perfFrameCount = 0;
      this._perfWorkMsAccum = 0;
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__santaApp = new SantaSalonApp();
});
