// Santa's North Pole Salon — Main Interactive Game Controller

import { SoundEngine } from './sound.js';
import { SantaRenderer, SANTA_GEO, SCENES } from './santa.js';
import { HAIR_STYLES, BEARD_STYLES, DEFAULT_WHITE } from './presets.js';
import { HairEngine, hexToRgb, hslToRgb } from './hairEngine.js';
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
  scissors: { icon: '✂️', name: 'Scissors', hasSize: true },
  trimmer: { icon: '💈', name: 'Trimmers', hasSize: true },
  razor: { icon: '🪒', name: 'Razor', hasSize: true },
  grow: { icon: '🧪', name: 'Magic Grow', hasSize: true },
  color: { icon: '🎨', name: 'Color Spray', hasSize: true },
  dryer: { icon: '💨', name: 'Blow Dryer', hasSize: true },
  accessory: { icon: '⭐', name: 'Sticker Stamp', hasSize: false },
  eraser: { icon: '🧽', name: 'Accessory Eraser', hasSize: true },
};

const TOOL_TIPS = {
  scissors: '✂️ Drag to snip hair & beard!',
  trimmer: '💈 Buzz for short neat stubble!',
  razor: '🪒 Glide to shave smooth & foamy!',
  grow: '🧪 Spray to sprout magic hair!',
  color: '🎨 Spray stripes or pick Any Color!',
  dryer: '💨 Blow & swish hair any way!',
  accessory: '⭐ Tap to stick, or drag to move!',
  eraser: '🧽 Rub over accessories to erase!',
};

const BRUSH_RADII = {
  small: 28,
  medium: 46,
  large: 70,
};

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

    // Active tool & color state
    this.activeTool = 'scissors';
    this.brushSizeKey = 'medium';
    this.selectedColor = { hex: '#e63946', rgb: hexToRgb('#e63946'), rainbow: false };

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
    // 1. Tool Dock buttons
    document.querySelectorAll('.tool-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectTool(btn.dataset.tool);
        this.sound.playPop(1.1);
      });
    });

    // 2. Right Panel Tabs (on mobile, tapping an active tab toggles collapsing the drawer for a huge canvas!)
    const customPanel = document.getElementById('custom-panel');
    const drawerToggleBtn = document.getElementById('btn-drawer-toggle');
    const setDrawerCollapsed = (collapsed) => {
      if (!customPanel) return;
      customPanel.classList.toggle('collapsed', collapsed);
      if (drawerToggleBtn) {
        drawerToggleBtn.setAttribute('aria-expanded', String(!collapsed));
        drawerToggleBtn.setAttribute('aria-label', collapsed ? 'Expand panel' : 'Collapse panel');
      }
    };
    if (drawerToggleBtn) {
      drawerToggleBtn.addEventListener('click', () => {
        setDrawerCollapsed(!customPanel.classList.contains('collapsed'));
        this.sound.playPop(1.15);
      });
    }

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isMobile = window.matchMedia('(max-width: 780px)').matches;
        const alreadyActive = btn.classList.contains('active');
        if (isMobile && alreadyActive && customPanel) {
          setDrawerCollapsed(!customPanel.classList.contains('collapsed'));
        } else {
          this.selectTab(btn.dataset.tab);
          if (isMobile) setDrawerCollapsed(false);
        }
        this.sound.playPop(1.25);
      });
    });

    // 3. Color Swatches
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
        this._setColor(sw.rainbow ? { rainbow: true } : { hex: sw.hex, rainbow: false });
        // Automatically switch to Color Spray tool when kid taps a color!
        if (this.activeTool !== 'color') {
          this.selectTool('color');
        }
        this.sound.playPop(1.15);
      });
      swatchGrid.appendChild(btn);
    });

    // Custom Any-Color Picker
    const customInput = document.getElementById('custom-color-input');
    customInput.addEventListener('input', (e) => {
      this._setColor({ hex: e.target.value, rainbow: false });
      if (this.activeTool !== 'color') {
        this.selectTool('color');
      }
    });

    // Quick Dye Buttons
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

    // Quick Grow & Classic Reset Buttons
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

    // Brush Size Pills & Mobile Quick Size Button
    const sizeOrder = ['small', 'medium', 'large'];
    const sizeNames = { small: 'Small', medium: 'Medium', large: 'Big' };
    const sizeShort = { small: 'S', medium: 'M', large: 'L' };
    const applyBrushSize = (sizeKey) => {
      this.brushSizeKey = sizeKey;
      document.querySelectorAll('.size-pill').forEach((b) => b.classList.toggle('active', b.dataset.size === sizeKey));
      const label = document.getElementById('brush-size-label');
      if (label) label.textContent = sizeNames[sizeKey];
      const mobileBtn = document.getElementById('btn-mobile-size');
      const mobileText = document.getElementById('mobile-size-text');
      if (mobileBtn) {
        mobileBtn.dataset.size = sizeKey;
        mobileBtn.setAttribute('aria-label', `Tool size: ${sizeNames[sizeKey]}`);
      }
      if (mobileText) mobileText.textContent = sizeShort[sizeKey];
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
        const next = sizeOrder[(sizeOrder.indexOf(this.brushSizeKey) + 1) % sizeOrder.length];
        applyBrushSize(next);
        this.sound.playPop(1.2);
      });
    }

    // 4. Hairstyle & Beard Style Cards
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

    // 5. Wearable Hats, Glasses & Neckwear
    const hatGrid = document.getElementById('wearable-hats');
    WEARABLE_HATS.forEach((item) => {
      const card = this._makeItemCard(item.emoji, item.name, () => {
        this._pushUndo();
        const res = this.accessories.toggleWearable(item.id);
        if (res.added) {
          this.santa.triggerReaction('accessory', true);
          this.sound.playPop(1.0);
          for (let i = 0; i < 10; i++) {
            this.hair.spawnSparkle(res.x + (Math.random() - 0.5) * 140, res.y + (Math.random() - 0.5) * 60);
          }
        } else {
          this.sound.playErase();
        }
        this._markActive(1000);
        this._syncUIState();
      });
      card.dataset.wearable = item.id;
      hatGrid.appendChild(card);
    });

    const faceGrid = document.getElementById('wearable-face');
    WEARABLE_FACE.forEach((item) => {
      const card = this._makeItemCard(item.emoji, item.name, () => {
        this._pushUndo();
        const res = this.accessories.toggleWearable(item.id);
        if (res.added) {
          this.santa.triggerReaction('accessory', true);
          this.sound.playPop(1.05);
          for (let i = 0; i < 8; i++) {
            this.hair.spawnSparkle(res.x + (Math.random() - 0.5) * 120, res.y + (Math.random() - 0.5) * 50);
          }
        } else {
          this.sound.playErase();
        }
        this._markActive(1000);
        this._syncUIState();
      });
      card.dataset.wearable = item.id;
      faceGrid.appendChild(card);
    });

    // Placeable Stickers Grid
    const stickerGrid = document.getElementById('sticker-grid');
    STICKER_ITEMS.forEach((item) => {
      const card = this._makeItemCard(item.emoji, item.name, () => {
        this.accessories.selectedStickerId = item.id;
        this.selectTool('accessory');
        this.sound.playPop(1.3);
        this._syncUIState();
      });
      card.dataset.sticker = item.id;
      stickerGrid.appendChild(card);
    });

    document.getElementById('btn-clear-acc').addEventListener('click', () => {
      this._pushUndo();
      this.accessories.clearAll();
      this.sound.playErase();
      this._markActive(800);
      this._syncUIState();
    });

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

    const ctxClearBtn = document.getElementById('btn-context-clear');
    if (ctxClearBtn) {
      ctxClearBtn.addEventListener('click', () => {
        this._pushUndo();
        this.accessories.clearAll();
        this.sound.playErase();
        this._markActive(800);
        this._syncUIState();
      });
    }

    const ctxEraseBtn = document.getElementById('btn-context-erase');
    if (ctxEraseBtn) {
      ctxEraseBtn.addEventListener('click', () => {
        this.selectTool('eraser');
        this.sound.playPop(1.1);
      });
    }

    // 6. Scenes & Fun Extras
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

    document.getElementById('btn-surprise').addEventListener('click', () => {
      this._surpriseSanta();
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

    const snowBtn = document.getElementById('btn-snow-toggle');
    snowBtn.addEventListener('click', () => {
      this.santa.snowEnabled = !this.santa.snowEnabled;
      snowBtn.textContent = this.santa.snowEnabled ? '❄️ Snow: ON' : '❄️ Snow: OFF';
      snowBtn.setAttribute('aria-pressed', String(this.santa.snowEnabled));
      this.sound.playPop(1.1);
      this._markActive(600);
    });

    // 7. Top Bar Actions (Undo, Reset, Sound, Selfie)
    document.getElementById('btn-undo').addEventListener('click', () => this._undo());

    document.getElementById('btn-reset').addEventListener('click', () => {
      this._pushUndo();
      this.hair.resetClassic();
      this.accessories.clearAll();
      this.santa.triggerReaction('reset', true);
      this.sound.playFestiveChime();
      this._markActive(1200);
      this._syncUIState();
    });

    const soundBtn = document.getElementById('btn-sound');
    soundBtn.addEventListener('click', () => {
      const next = !this.sound.enabled;
      this.sound.setEnabled(next);
      soundBtn.querySelector('.icon').textContent = next ? '🔊' : '🔇';
      soundBtn.setAttribute('aria-pressed', String(next));
      soundBtn.setAttribute('aria-label', next ? 'Sound On' : 'Sound Off');
      if (next) this.sound.playPop(1.2);
    });

    document.getElementById('btn-selfie').addEventListener('click', () => this._takeSelfie());

    const selfieDialog = document.getElementById('selfie-dialog');
    document.getElementById('btn-close-selfie').addEventListener('click', () => selfieDialog.close());
    document.getElementById('btn-keep-styling').addEventListener('click', () => selfieDialog.close());
    selfieDialog.addEventListener('click', (e) => {
      if (e.target === selfieDialog) selfieDialog.close();
    });

    // Keyboard Undo shortcut (Cmd/Ctrl + Z)
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        this._undo();
      }
    });
  }

  _makeItemCard(emoji, name, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item-card';
    btn.innerHTML = `<span class="item-emoji" aria-hidden="true">${emoji}</span><span class="item-name">${name}</span>`;
    btn.addEventListener('click', onClick);
    return btn;
  }

  selectTool(toolId) {
    this.activeTool = toolId;
    document.querySelectorAll('.tool-btn').forEach((b) => {
      const isActive = b.dataset.tool === toolId;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-checked', String(isActive));
    });

    // Smart auto-tab switching so the active tool's options are ALWAYS right in front of you!
    if (toolId === 'color') {
      this.selectTab('colors');
    } else if (toolId === 'accessory') {
      this.selectTab('stickers');
    }

    this._updateContextBar();
  }

  _updateContextBar() {
    const meta = TOOL_META[this.activeTool] || TOOL_META.scissors;
    const badge = document.getElementById('context-badge');
    const title = document.getElementById('context-title');
    const sizeGroup = document.getElementById('context-size-group');
    const clearBtn = document.getElementById('btn-context-clear');
    const eraseBtn = document.getElementById('btn-context-erase');
    const banner = document.getElementById('tool-tip-banner');

    const stMeta = this.accessories.getSelectedStickerMeta();

    // Update Stickers dock button & Stickers tab banner to ALWAYS reflect the active sticker!
    const dockIcon = document.getElementById('tool-sticker-icon');
    const dockLabel = document.getElementById('tool-sticker-label');
    if (dockIcon) dockIcon.textContent = stMeta.emoji;
    if (dockLabel) dockLabel.textContent = stMeta.name.split(' ').pop();

    const bannerEmoji = document.getElementById('active-sticker-emoji');
    const bannerName = document.getElementById('active-sticker-name');
    if (bannerEmoji) bannerEmoji.textContent = stMeta.emoji;
    if (bannerName) bannerName.textContent = stMeta.name;

    if (this.activeTool === 'accessory') {
      if (badge) {
        badge.textContent = stMeta.emoji;
        badge.style.background = '#ffffff';
      }
      if (title) title.textContent = `Stamping: ${stMeta.name}`;
      if (sizeGroup) sizeGroup.hidden = true;
      if (clearBtn) clearBtn.hidden = true;
      if (eraseBtn) eraseBtn.hidden = false;
      if (banner) banner.textContent = `${stMeta.emoji} Tap to stick ${stMeta.name}, or drag items!`;
    } else if (this.activeTool === 'color') {
      if (badge) {
        badge.textContent = this.selectedColor.rainbow ? '🌈' : '';
        badge.style.background = this.selectedColor.rainbow ? '#ffffff' : this.selectedColor.hex;
      }
      if (title) title.textContent = this.selectedColor.rainbow ? 'Rainbow Spray' : 'Color Spray';
      if (sizeGroup) sizeGroup.hidden = false;
      if (clearBtn) clearBtn.hidden = true;
      if (eraseBtn) eraseBtn.hidden = true;
      if (banner) banner.textContent = TOOL_TIPS.color;
    } else if (this.activeTool === 'eraser') {
      if (badge) {
        badge.textContent = meta.icon;
        badge.style.background = '#ffffff';
      }
      if (title) title.textContent = meta.name;
      if (sizeGroup) sizeGroup.hidden = false;
      if (clearBtn) clearBtn.hidden = false;
      if (eraseBtn) eraseBtn.hidden = true;
      if (banner) banner.textContent = TOOL_TIPS.eraser;
    } else {
      if (badge) {
        badge.textContent = meta.icon;
        badge.style.background = '#ffffff';
      }
      if (title) title.textContent = meta.name;
      if (sizeGroup) sizeGroup.hidden = !meta.hasSize;
      if (clearBtn) clearBtn.hidden = true;
      if (eraseBtn) eraseBtn.hidden = true;
      if (banner) banner.textContent = TOOL_TIPS[this.activeTool] || '';
    }
  }

  selectTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const isActive = b.dataset.tab === tabId;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `pane-${tabId}`);
    });
  }

  _setColor(opt) {
    if (opt.rainbow) {
      this.selectedColor = { hex: '#ec4899', rgb: [236, 72, 153], rainbow: true };
    } else {
      this.selectedColor = { hex: opt.hex, rgb: hexToRgb(opt.hex), rainbow: false };
      document.getElementById('custom-color-input').value = opt.hex;
    }

    // Update spray tool icon color dynamically!
    const sprayBody = document.getElementById('tool-spray-body');
    if (sprayBody) {
      sprayBody.setAttribute('fill', this.selectedColor.rainbow ? '#f59e0b' : this.selectedColor.hex);
    }

    // Highlight active swatch
    const swatchBtns = document.querySelectorAll('.swatch-btn');
    swatchBtns.forEach((btn, idx) => {
      const sw = COLOR_SWATCHES[idx];
      const match = sw.rainbow
        ? this.selectedColor.rainbow
        : (!this.selectedColor.rainbow && sw.hex.toLowerCase() === this.selectedColor.hex.toLowerCase());
      btn.classList.toggle('active', match);
    });
    this._updateContextBar();
  }

  _syncUIState() {
    document.querySelectorAll('[data-hair-style]').forEach((el) => {
      el.classList.toggle('active', el.dataset.hairStyle === this.hair.hairStyleId);
    });
    document.querySelectorAll('[data-beard-style]').forEach((el) => {
      el.classList.toggle('active', el.dataset.beardStyle === this.hair.beardStyleId);
    });
    document.querySelectorAll('[data-wearable]').forEach((el) => {
      el.classList.toggle('active', this.accessories.isWearableActive(el.dataset.wearable));
    });
    document.querySelectorAll('[data-sticker]').forEach((el) => {
      el.classList.toggle('active', el.dataset.sticker === this.accessories.selectedStickerId);
    });
    document.querySelectorAll('[data-scene]').forEach((el) => {
      el.classList.toggle('active', el.dataset.scene === this.santa.sceneId);
    });

    const undoBtn = document.getElementById('btn-undo');
    if (undoBtn) {
      undoBtn.disabled = this.undoStack.length === 0;
    }
    this._updateContextBar();
  }

  // ==================== UNDO & SURPRISE ====================

  _captureState() {
    return {
      hair: this.hair.createSnapshot(),
      accessories: this.accessories.createSnapshot(),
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

    // Random fun accessories + baubles in beard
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

      // Responsive hero framing: on portrait phone viewports, zoom closer on Santa so little fingers have a generous target!
      const isPortrait = h > w * 0.95 && w < 620;
      const fitW = isPortrait ? 640 : 820;
      const fitH = isPortrait ? 760 : 820;
      const scale = Math.min(w / fitW, h / fitH);
      this.view = {
        width: w,
        height: h,
        dpr,
        scale,
        offsetX: (w - 900 * scale) / 2,
        offsetY: (h - 900 * scale) / 2 - (isPortrait ? 24 : 14) * scale,
      };
      this._perfStats.dpr = dpr;
      this._perfStats.canvasWidth = pixelW;
      this._perfStats.canvasHeight = pixelH;
      this._perfStats.canvasPixels = pixelW * pixelH;
      this._markActive(600);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(this.canvas.parentElement);
    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(resize);
  }

  _clientToStage(clientX, clientY, pointerType) {
    const rect = this.canvas.getBoundingClientRect();
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    let sx = (cx - this.view.offsetX) / this.view.scale;
    let sy = (cy - this.view.offsetY) / this.view.scale;

    // Slight ergonomic offset for touch fingers on grooming tools so kids see the blades clearly
    if (pointerType === 'touch' && this.activeTool !== 'accessory') {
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

      // Cute interactive cherry-nose boop! (unless placing a sticker directly on his nose)
      const distNose = Math.hypot(pt.x - SANTA_GEO.noseX, (pt.y - offsetY) - SANTA_GEO.noseY);
      if (distNose < 28 && this.activeTool !== 'accessory' && this.activeTool !== 'eraser') {
        this.santa.triggerReaction('boop', true);
        this.sound.playPop(1.45);
        for (let i = 0; i < 8; i++) {
          this.hair.spawnSparkle(pt.x + (Math.random() - 0.5) * 40, pt.y + (Math.random() - 0.5) * 40, [255, 130, 145]);
        }
      }

      if (this.activeTool === 'accessory') {
        // Either grab an existing sticker/wearable to move it, or place the selected sticker!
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
          this.accessories.addSticker(this.accessories.selectedStickerId, pt.x, pt.y - offsetY);
          this.pointer.strokeModified = true;
          this.santa.triggerReaction('accessory');
          this.sound.playPop(1.0);
          for (let i = 0; i < 8; i++) {
            this.hair.spawnSparkle(pt.x + (Math.random() - 0.5) * 44, pt.y + (Math.random() - 0.5) * 44);
          }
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

      // Cute interactive cherry-nose boop! (unless placing a sticker directly on his nose)
      const distNose = Math.hypot(pt.x - SANTA_GEO.noseX, (pt.y - offsetY) - SANTA_GEO.noseY);
      if (distNose < 28 && this.activeTool !== 'accessory' && this.activeTool !== 'eraser') {
        this.santa.triggerReaction('boop', true);
        this.sound.playPop(1.45);
        for (let i = 0; i < 8; i++) {
          this.hair.spawnSparkle(pt.x + (Math.random() - 0.5) * 40, pt.y + (Math.random() - 0.5) * 40, [255, 130, 145]);
        }
      }

      if (this.activeTool === 'accessory') {
        if (this.pointer.draggingItem) {
          const d = this.pointer.draggingItem;
          d.item.x = pt.x + d.dx;
          d.item.y = pt.y + d.dy - offsetY;
          this.pointer.strokeModified = true;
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
      offsetY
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

  // ==================== SELFIE PHOTO BOOTH ====================

  _takeSelfie() {
    this.sound.playSelfieShutter();
    this.santa.triggerReaction('excited', false);

    // Trigger bright white camera flash
    const flash = document.getElementById('camera-flash');
    flash.classList.add('flashing');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => flash.classList.remove('flashing'));
    });

    // Render crisp 900x900 photo without cursor
    const off = document.createElement('canvas');
    off.width = 900;
    off.height = 900;
    const octx = off.getContext('2d');
    this._renderSceneToContext(octx, this.elapsed, false);

    // Decorative corner snow-gold photo badge
    octx.save();
    octx.fillStyle = 'rgba(255, 250, 240, 0.9)';
    octx.beginPath();
    octx.roundRect(22, 836, 260, 42, 21);
    octx.fill();
    octx.font = '800 20px "Fredoka", "Avenir Next Rounded", ui-rounded, sans-serif';
    octx.fillStyle = '#b91c1c';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText("🎅 Santa's Salon ✨", 152, 858);
    octx.restore();

    const dataUrl = off.toDataURL('image/png');
    document.getElementById('selfie-preview-img').src = dataUrl;
    document.getElementById('btn-download-selfie').href = dataUrl;

    const dialog = document.getElementById('selfie-dialog');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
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
    if (this.activeTool !== 'accessory') {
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
        // Blades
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
        // Clipper teeth
        ctx.fillStyle = '#cbd5e1';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-24, -18, 48, 16, 4);
        ctx.fill();
        ctx.stroke();
        // Clipper body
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
        // Razor head
        ctx.fillStyle = '#e2e8f0';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-30, -12, 60, 18, 6);
        ctx.fill();
        ctx.stroke();
        // Blade slit
        ctx.strokeStyle = '#64748b';
        ctx.beginPath();
        ctx.moveTo(-22, -3);
        ctx.lineTo(22, -3);
        ctx.stroke();
        // Red handle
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
        // Magic green glowing potion bottle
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
        // Nozzle cap
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.roundRect(-8, -14, 20, 14, 4);
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'dryer': {
        ctx.rotate(-0.2);
        // Barrel
        ctx.fillStyle = '#a855f7';
        ctx.strokeStyle = '#581c87';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(-16, -16, 56, 28, 12);
        ctx.fill();
        ctx.stroke();
        // Handle
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.roundRect(14, 12, 18, 36, 8);
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'accessory': {
        // Show a soft live ghost preview of the EXACT currently selected sticker right under the cursor!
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
