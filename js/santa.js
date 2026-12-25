// Santa Character Renderer, Expressive Face Reactions & Festive North Pole Scenes

export const SANTA_GEO = {
  cx: 450,
  headY: 420,
  headRx: 136,
  headRy: 156,
  eyeLeftX: 398,
  eyeRightX: 502,
  eyeY: 402,
  noseX: 450,
  noseY: 446,
  mouthX: 450,
  mouthY: 500,
  earLeftX: 308,
  earRightX: 592,
  earY: 426,
};

export const SCENES = [
  { id: 'salon', name: 'North Pole Salon', emoji: '💈' },
  { id: 'blizzard', name: 'Arctic Blizzard', emoji: '🌨️' },
  { id: 'disco', name: 'Holiday Disco', emoji: '🪩' },
  { id: 'space', name: 'Outer Space', emoji: '🚀' },
  { id: 'beach', name: 'Sunny Beach', emoji: '🏖️' },
  { id: 'fireplace', name: 'Cozy Hearth', emoji: '🔥' },
  { id: 'gingerbread', name: 'Candy Lane', emoji: '🍬' },
  { id: 'starry', name: 'Christmas Eve', emoji: '🌌' },
  { id: 'aurora', name: 'Northern Lights', emoji: '✨' },
];

export const OUTFITS = [
  {
    id: 'classic',
    name: 'Classic',
    emoji: '🎅',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#DC2626" stroke="#991B1B" stroke-width="2.2" stroke-linejoin="round"/><rect x="21" y="18" width="6" height="24" fill="#FFFBF4"/><circle cx="24" cy="28" r="2.2" fill="#FACC15" stroke="#B45309" stroke-width="1"/><circle cx="24" cy="36" r="2.2" fill="#FACC15" stroke="#B45309" stroke-width="1"/><path d="M16 18C18 14 21 15 24 15C27 15 30 14 32 18C30 21 18 21 16 18Z" fill="#FFFBF4" stroke="#E2E8F0" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'pajamas',
    name: 'Pajamas',
    emoji: '🛌',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 20V41M22 18V41M26 18V41M32 20V41" stroke="#E0F2FE" stroke-width="2.4"/><path d="M17 16L24 23L31 16L28 13H20L17 16Z" fill="#FFFFFF" stroke="#0369A1" stroke-width="1.6" stroke-linejoin="round"/><circle cx="31" cy="31" r="3.6" fill="#FDE047"/></svg>`,
  },
  {
    id: 'plaid-pjs',
    name: 'Plaid PJs',
    emoji: '🧣',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="2.2" stroke-linejoin="round"/><path d="M18 19V41M30 19V41M12 28H36M11 36H37" stroke="#1E293B" stroke-width="3.2" opacity="0.72"/><path d="M18 16L24 22L30 16" fill="#FEF3C7" stroke="#7F1D1D" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'ugly-sweater',
    name: 'Sweater',
    emoji: '🧶',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#16A34A" stroke="#14532D" stroke-width="2.2" stroke-linejoin="round"/><path d="M13 26L16 23L19 26L22 23L25 26L28 23L31 26L34 23" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 28L28 36H20L24 28Z" fill="#EF4444" stroke="#FEF08A" stroke-width="1.4" stroke-linejoin="round"/><rect x="18" y="14" width="12" height="5" rx="2.5" fill="#DC2626" stroke="#991B1B" stroke-width="1.6"/></svg>`,
  },
  {
    id: 'hawaiian',
    name: 'Aloha',
    emoji: '🌺',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#06B6D4" stroke="#0E7490" stroke-width="2.2" stroke-linejoin="round"/><path d="M18 17L24 25L30 17" fill="#FEF08A" stroke="#0E7490" stroke-width="1.6" stroke-linejoin="round"/><circle cx="17" cy="31" r="4" fill="#FB7185"/><circle cx="17" cy="31" r="1.4" fill="#FDE047"/><circle cx="31" cy="35" r="3.8" fill="#F472B6"/><circle cx="31" cy="35" r="1.3" fill="#FDE047"/><circle cx="31" cy="24" r="3" fill="#4ADE80"/></svg>`,
  },
  {
    id: 'spacesuit',
    name: 'Astronaut',
    emoji: '👩‍🚀',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#F8FAFC" stroke="#64748B" stroke-width="2.2" stroke-linejoin="round"/><rect x="17" y="14" width="14" height="5" rx="2.5" fill="#94A3B8" stroke="#475569" stroke-width="1.6"/><rect x="18" y="25" width="12" height="9" rx="2.5" fill="#1E293B" stroke="#64748B" stroke-width="1.5"/><circle cx="21.5" cy="29.5" r="1.7" fill="#38BDF8"/><circle cx="26.5" cy="29.5" r="1.7" fill="#EF4444"/><path d="M13 38H35" stroke="#EF4444" stroke-width="2.6"/></svg>`,
  },
  {
    id: 'disco-suit',
    name: 'Disco',
    emoji: '🪩',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#9333EA" stroke="#581C87" stroke-width="2.2" stroke-linejoin="round"/><path d="M17 17L24 30L31 17" fill="#F472B6" stroke="#FACC15" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="29" r="1.5" fill="#FDE047"/><circle cx="32" cy="29" r="1.5" fill="#38BDF8"/><circle cx="19" cy="36" r="1.5" fill="#FDE047"/><circle cx="29" cy="36" r="1.5" fill="#F472B6"/></svg>`,
  },
  {
    id: 'tuxedo',
    name: 'Tuxedo',
    emoji: '🤵',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#1E293B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/><path d="M19 17L24 34L29 17H19Z" fill="#FFFFFF"/><path d="M16 18L24 32L32 18" stroke="#475569" stroke-width="2.4" stroke-linejoin="round"/><circle cx="31" cy="26" r="2.6" fill="#EF4444"/></svg>`,
  },
  {
    id: 'superhero',
    name: 'Super',
    emoji: '🦸',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M7 42L12 18H36L41 42H7Z" fill="#DC2626"/><path d="M11 42C12 26 16 18 24 18C32 18 36 26 37 42H11Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="2.2"/><path d="M24 23L30 28L24 36L18 28L24 23Z" fill="#FACC15" stroke="#B45309" stroke-width="1.6" stroke-linejoin="round"/><circle cx="17" cy="20" r="2.2" fill="#FACC15"/><circle cx="31" cy="20" r="2.2" fill="#FACC15"/></svg>`,
  },
  {
    id: 'elf-tunic',
    name: 'Elf',
    emoji: '🧝',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#16A34A" stroke="#14532D" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 21L18 27L24 22L30 27L34 21L30 16H18L14 21Z" fill="#EF4444" stroke="#991B1B" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="27.5" r="2" fill="#FACC15"/><circle cx="30" cy="27.5" r="2" fill="#FACC15"/><rect x="11" y="34" width="26" height="4.5" fill="#1E293B"/><rect x="21" y="33" width="6" height="6.5" rx="1" stroke="#FACC15" stroke-width="1.8" fill="none"/></svg>`,
  },
  {
    id: 'hoodie',
    name: 'Hoodie',
    emoji: '🧥',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#38BDF8" stroke="#0369A1" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 19C16 13 32 13 33 19C30 23 18 23 15 19Z" fill="#E0F2FE" stroke="#0369A1" stroke-width="1.8"/><path d="M21 21V31M27 21V31" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/><circle cx="21" cy="32" r="1.8" fill="#F43F5E"/><circle cx="27" cy="32" r="1.8" fill="#F43F5E"/></svg>`,
  },
  {
    id: 'pirate-coat',
    name: 'Pirate',
    emoji: '🏴‍☠️',
    svg: `<svg viewBox="0 0 48 48" fill="none"><path d="M10 42C11 25 16 17 24 17C32 17 37 25 38 42H10Z" fill="#1E3A8A" stroke="#172554" stroke-width="2.2" stroke-linejoin="round"/><path d="M19 17H29L27 32H21L19 17Z" fill="#FFFBEB"/><path d="M13 21L35 39" stroke="#78350F" stroke-width="4" stroke-linecap="round"/><rect x="12" y="18" width="6" height="4" rx="2" fill="#FACC15"/><rect x="30" y="18" width="6" height="4" rx="2" fill="#FACC15"/></svg>`,
  },
];

const REACTION_LINES = {
  shave: ['Brrr, chilly chin!', 'So smooth!', 'Wait... where did it go?!', 'Ho ho WHOA!'],
  trim: ['Bzzzz! Nice & neat!', 'Looking sharp!', 'Ooh, tickles!'],
  snip: ['Snip snip!', 'Ooh, fancy cut!', 'Hmm, interesting!', 'Stylish!'],
  color: ['Groovy color!', 'So bright!', 'Ho ho fabulous!', 'Mrs. Claus will love it!'],
  grow: ['Whoa, so bushy!', 'Magic hair!', 'Growing fast!'],
  dryer: ['Woooosh!', 'So breezy!', 'Windy North Pole!'],
  accessory: ['Snazzy!', 'Looking cool!', 'Deck the beard!'],
  outfit: ['So comfy!', 'Snazzy outfit!', 'Looking sharp!', 'Ho Ho fashion!'],
  boop: ['Boop! Ho Ho!', 'Hehe, my nose!', 'Rudolph? Is that you?'],
  surprise: ['TA-DA!! Ho Ho!', 'Whoa, new me!', 'Ready to party!', 'Fashion icon Santa!'],
  scene_blizzard: ['Brrrr! So windy!', 'Hold onto my beard!'],
  scene_disco: ['Boogie time! Ho Ho!', 'Groovy Santa!'],
  scene_space: ['Zero gravity beard!!', 'To the North Star!'],
  scene_beach: ['Christmas in July!', 'Pass the cocoa!'],
  reset: ['Classic Santa is back!', 'Ho Ho Ho!'],
};

const IDLE_MOODS = ['happy', 'smirk', 'wink', 'confused', 'happy', 'smirk'];

const PI2 = Math.PI * 2;

// Precomputed opacity buckets for zero-allocation batched snow & star rendering
const SNOW_STYLES_1 = ['rgba(255,255,255,0.54)', 'rgba(255,255,255,0.72)', 'rgba(255,255,255,0.90)'];
const SNOW_STYLES_09 = ['rgba(255,255,255,0.48)', 'rgba(255,255,255,0.64)', 'rgba(255,255,255,0.82)'];
const BLIZZ_BG_STYLES = ['rgba(255,255,255,0.39)', 'rgba(255,255,255,0.52)', 'rgba(255,255,255,0.66)'];
const BLIZZ_FG_STYLES = ['rgba(255,255,255,0.44)', 'rgba(255,255,255,0.59)', 'rgba(255,255,255,0.75)'];
const STAR_WARM_STYLES = ['rgba(255,250,220,0.45)', 'rgba(255,250,220,0.65)', 'rgba(255,250,220,0.84)', 'rgba(255,250,220,0.98)'];
const STAR_GOLD_STYLES = ['rgba(255,252,215,0.42)', 'rgba(255,252,215,0.62)', 'rgba(255,252,215,0.82)', 'rgba(255,252,215,0.98)'];
const STAR_WHITE_STYLES = ['rgba(255,255,255,0.42)', 'rgba(255,255,255,0.62)', 'rgba(255,255,255,0.82)', 'rgba(255,255,255,0.98)'];

function _createOffscreen(w, h) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// Body/head base tight bounding box (saves ~50% GPU blit area vs full 900x900)
const BODY_CACHE_X = 140;
const BODY_CACHE_Y = 250;
const BODY_CACHE_W = 620;
const BODY_CACHE_H = 676;

// Cherry nose tight offscreen sprite bounds
const NOSE_CACHE_W = 70;
const NOSE_CACHE_H = 60;
const NOSE_CACHE_OX = 35;
const NOSE_CACHE_OY = 28;

// Precomputed string-light bulb positions (static geometry — never moves!)
const STRING_LIGHT_BULBS = (() => {
  const bulbColors = ['#ff4d5a', '#facc15', '#34d399', '#38bdf8', '#f472b6'];
  const count = 13;
  const arr = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = t * 900;
    const seg = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    const y = (1 - seg) * (1 - seg) * (t < 0.5 ? 24 : 38)
      + 2 * (1 - seg) * seg * 86
      + seg * seg * (t < 0.5 ? 38 : 24);
    arr.push({ x, y, color: bulbColors[i % bulbColors.length], idx: i });
  }
  return arr;
})();

export class SantaRenderer {
  constructor() {
    this.sceneId = 'salon';
    this.outfitId = 'classic';
    this.snowEnabled = true;

    // Animated dynamic expression state
    this.mood = 'happy'; // happy, smirk, confused, wink, surprised, tickled, amazed, breezy, excited
    this.moodTimer = 0;
    this.idleMoodTimer = 3.2;
    this.idleMoodIdx = 0;
    this.blinkTimer = 2.4;
    this.blinkAmount = 0; // 0 = open, 1 = closed
    this.chuckleBounce = 0;
    this.surpriseAnim = 0; // 1 -> 0 celebratory leap & wobble on Surprise!
    this.browTilt = 0; // smoothly interpolated personality lean
    this.lookX = 450;
    this.lookY = 420;

    // Blizzard wind gusts
    this.blizzardFlakes = Array.from({ length: 110 }, () => {
      const alpha = 0.45 + Math.random() * 0.52;
      return {
        x: Math.random() * 960,
        y: Math.random() * 900,
        r: 2 + Math.random() * 5.2,
        vx: 340 + Math.random() * 320,
        vy: 70 + Math.random() * 110,
        alpha,
        bucket: alpha < 0.62 ? 0 : alpha < 0.79 ? 1 : 2,
      };
    });

    // Floating speech bubble
    this.speechText = '';
    this.speechTimer = 0;
    this.lastSpeechAt = 0;

    // Snowflakes
    this.snowflakes = Array.from({ length: 56 }, () => {
      const alpha = 0.45 + Math.random() * 0.5;
      return {
        x: Math.random() * 900,
        y: Math.random() * 900,
        r: 2 + Math.random() * 4.5,
        vy: 22 + Math.random() * 45,
        vx: -12 + Math.random() * 24,
        phase: Math.random() * PI2,
        alpha,
        bucket: alpha < 0.62 ? 0 : alpha < 0.78 ? 1 : 2,
      };
    });

    // Twinkle stars
    this.stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * 900,
      y: Math.random() * 540,
      r: 1.5 + Math.random() * 3,
      phase: Math.random() * PI2,
    }));

    // Offscreen caches (reusable 900x900 static scene cache + static Santa body/head + cherry nose + small sprites)
    this._backdropCache = _createOffscreen(900, 900);
    this._backdropCacheSceneId = null;
    this._bodyCache = null;
    this._noseCache = null;
    this._fireGlowCache = null;
    this._spacePlanet1 = null;
    this._spacePlanet2 = null;
    this._barberGlossSprite = null;
    this._auroraGrads = null;
    this._auroraGradCtx = null;
    this._cacheStats = { backdropBlits: 0, bodyBlits: 0, noseBlits: 0, backdropRebuilds: 0 };

    // Build static Santa body/head & cherry nose caches once at startup
    this._buildBodyCache();
    this._buildNoseCache();
  }

  _buildBodyCache() {
    const c = _createOffscreen(BODY_CACHE_W, BODY_CACHE_H);
    if (!c) return;
    const g = c.getContext('2d');
    g.translate(-BODY_CACHE_X, -BODY_CACHE_Y);
    this._renderBodyAndHeadBaseDirect(g);
    this._bodyCache = c;
  }

  _buildNoseCache() {
    const c = _createOffscreen(NOSE_CACHE_W, NOSE_CACHE_H);
    if (!c) return;
    const g = c.getContext('2d');
    g.translate(NOSE_CACHE_OX - SANTA_GEO.noseX, NOSE_CACHE_OY - SANTA_GEO.noseY);
    this._renderCherryNoseDirect(g);
    this._noseCache = c;
  }

  _ensureFireGlowCache() {
    if (this._fireGlowCache) return this._fireGlowCache;
    // 450x450 scaled 2x is smooth and 4x cheaper than rebuilding a 900x900 radial gradient every frame
    const c = _createOffscreen(450, 450);
    if (!c) return null;
    const g = c.getContext('2d');
    const glow = g.createRadialGradient(225, 410, 20, 225, 310, 240);
    glow.addColorStop(0, 'rgba(255, 195, 70, 1)');
    glow.addColorStop(1, 'rgba(255, 110, 20, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, 450, 450);
    this._fireGlowCache = c;
    return c;
  }

  _ensureSpaceSprites() {
    if (this._spacePlanet1 && this._spacePlanet2) return;
    // Peppermint ringed planet sprite (240x150 centered at 120, 75)
    const p1 = _createOffscreen(240, 150);
    if (p1) {
      const g = p1.getContext('2d');
      g.translate(120, 75);
      g.strokeStyle = 'rgba(250, 204, 21, 0.72)';
      g.lineWidth = 12;
      g.beginPath();
      g.ellipse(0, 0, 105, 26, -0.32, 0, PI2);
      g.stroke();

      const pg = g.createRadialGradient(-18, -18, 8, 0, 0, 58);
      pg.addColorStop(0, '#fda4af');
      pg.addColorStop(0.55, '#e11d48');
      pg.addColorStop(1, '#881337');
      g.fillStyle = pg;
      g.beginPath();
      g.arc(0, 0, 56, 0, PI2);
      g.fill();

      g.strokeStyle = '#fde047';
      g.lineWidth = 10;
      g.beginPath();
      g.ellipse(0, 0, 105, 26, -0.32, 0, Math.PI);
      g.stroke();
      this._spacePlanet1 = p1;
    }

    // Blue-ice planet sprite (96x96 centered at 48, 48)
    const p2 = _createOffscreen(96, 96);
    if (p2) {
      const g = p2.getContext('2d');
      g.translate(48, 48);
      const bg = g.createRadialGradient(-15, -15, 6, 0, 0, 42);
      bg.addColorStop(0, '#bae6fd');
      bg.addColorStop(0.6, '#0284c7');
      bg.addColorStop(1, '#1e3a8a');
      g.fillStyle = bg;
      g.beginPath();
      g.arc(0, 0, 40, 0, PI2);
      g.fill();
      this._spacePlanet2 = p2;
    }
  }

  _ensureBackdropCache(sceneId) {
    if (!this._backdropCache) return null;
    if (this._backdropCacheSceneId === sceneId) return this._backdropCache;

    const g = this._backdropCache.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, 900, 900);

    switch (sceneId) {
      case 'blizzard':
        this._renderStaticBlizzard(g);
        break;
      case 'space':
        this._renderStaticSpace(g);
        break;
      case 'beach':
        this._renderStaticBeach(g);
        break;
      case 'starry':
        this._renderStaticStarry(g);
        break;
      case 'fireplace':
        this._renderStaticFireplace(g);
        break;
      case 'gingerbread':
        this._renderStaticGingerbread(g);
        break;
      case 'disco':
        this._renderStaticDisco(g);
        break;
      case 'aurora':
        this._renderStaticAurora(g);
        break;
      case 'salon':
      default:
        this._renderStaticSalon(g);
        break;
    }

    this._backdropCacheSceneId = sceneId;
    this._cacheStats.backdropRebuilds++;
    return this._backdropCache;
  }

  setScene(sceneId) {
    this.sceneId = sceneId;
    if (sceneId === 'blizzard') {
      this.triggerReaction('scene_blizzard', true);
    } else if (sceneId === 'disco') {
      this.triggerReaction('scene_disco', true);
    } else if (sceneId === 'space') {
      this.triggerReaction('scene_space', true);
    } else if (sceneId === 'beach') {
      this.triggerReaction('scene_beach', true);
    }
  }

  setOutfit(outfitId) {
    const valid = OUTFITS.some((o) => o.id === outfitId) ? outfitId : 'classic';
    if (this.outfitId === valid) return;
    this.outfitId = valid;
    this._buildBodyCache();
  }

  triggerSurpriseCelebrate() {
    this.surpriseAnim = 1;
    this.chuckleBounce = 1;
    this.triggerReaction('surprise', true);
  }

  setLookTarget(x, y) {
    this.lookX = x;
    this.lookY = y;
  }

  triggerReaction(kind, forceBubble = false) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const moodChoices = {
      shave: ['surprised', 'confused', 'surprised'],
      trim: ['tickled', 'smirk', 'tickled'],
      snip: ['smirk', 'confused', 'happy', 'wink'],
      color: ['excited', 'amazed', 'smirk'],
      grow: ['amazed', 'surprised', 'excited'],
      dryer: ['breezy'],
      accessory: ['smirk', 'wink', 'excited'],
      outfit: ['excited', 'wink', 'smirk'],
      boop: ['wink', 'tickled', 'surprised'],
      surprise: ['excited', 'wink', 'amazed'],
      scene_blizzard: ['breezy', 'surprised'],
      scene_disco: ['excited', 'smirk', 'wink'],
      scene_space: ['amazed', 'surprised'],
      scene_beach: ['smirk', 'wink', 'happy'],
      reset: ['happy', 'wink'],
    };
    const pool = moodChoices[kind] || ['happy'];
    this.mood = pick(pool);
    this.moodTimer = kind === 'boop' ? 1.8 : 1.45;
    this.idleMoodTimer = 4.0 + Math.random() * 2.5;

    if (kind === 'accessory' || kind === 'reset' || kind === 'color' || kind === 'boop') {
      this.chuckleBounce = Math.min(1, this.chuckleBounce + 0.7);
    }

    const now = performance.now();
    if (forceBubble || (now - this.lastSpeechAt > 3400 && Math.random() < 0.28)) {
      const list = REACTION_LINES[kind];
      if (list && list.length) {
        this.speechText = list[Math.floor(Math.random() * list.length)];
        this.speechTimer = 2.1;
        this.lastSpeechAt = now;
      }
    }
  }

  update(dt, time) {
    // Natural blinking
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.blinkAmount = Math.min(1, this.blinkAmount + dt * 14);
      if (this.blinkAmount >= 1) {
        this.blinkTimer = 2.1 + Math.random() * 3.2;
      }
    } else if (this.blinkAmount > 0) {
      this.blinkAmount = Math.max(0, this.blinkAmount - dt * 11);
    }

    // Reactive mood decay & lively spontaneous idle expressions (smile -> smirk -> wink -> confused!)
    if (this.moodTimer > 0) {
      this.moodTimer -= dt;
      if (this.moodTimer <= 0) {
        this.mood = 'happy';
      }
    } else {
      this.idleMoodTimer -= dt;
      if (this.idleMoodTimer <= 0) {
        this.idleMoodIdx = (this.idleMoodIdx + 1) % IDLE_MOODS.length;
        this.mood = IDLE_MOODS[this.idleMoodIdx];
        this.idleMoodTimer = this.mood === 'wink' ? 1.3 : (2.6 + Math.random() * 2.2);
      }
    }

    // Subtle expressive brow/cheek shift
    const targetTilt = this.mood === 'confused' ? 1 : this.mood === 'smirk' ? -0.75 : 0;
    this.browTilt += (targetTilt - this.browTilt) * Math.min(1, dt * 8);

    // Bounce & surprise celebration decay
    if (this.chuckleBounce > 0) {
      this.chuckleBounce = Math.max(0, this.chuckleBounce - dt * 2.8);
    }
    if (this.surpriseAnim > 0) {
      this.surpriseAnim = Math.max(0, this.surpriseAnim - dt * 1.45);
    }

    // Scene-specific spontaneous personality flavor
    if (this.moodTimer <= 0) {
      if (this.sceneId === 'blizzard' && Math.sin(time * 2.2) > 0.35) {
        this.mood = 'breezy';
      } else if (this.sceneId === 'disco' && Math.sin(time * 3.1) > 0.45) {
        this.mood = 'excited';
      }
    }

    // Speech bubble decay
    if (this.speechTimer > 0) {
      this.speechTimer = Math.max(0, this.speechTimer - dt);
    }

    // Blizzard high-speed snowstorm particles
    if (this.sceneId === 'blizzard') {
      for (const f of this.blizzardFlakes) {
        f.x += f.vx * dt;
        f.y += (f.vy + Math.sin(time * 5 + f.x * 0.01) * 45) * dt;
        if (f.x > 940) {
          f.x = -30;
          f.y = Math.random() * 900;
        }
        if (f.y > 930) f.y = -20;
      }
    }

    // Snowflakes
    if (this.snowEnabled) {
      for (const f of this.snowflakes) {
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(time * 1.4 + f.phase) * 14) * dt;
        if (f.y > 920) {
          f.y = -10;
          f.x = Math.random() * 900;
        }
        if (f.x < -15) f.x = 915;
        if (f.x > 915) f.x = -15;
      }
    }
  }

  getIdleOffsetY(time) {
    return this.getCharacterPose(time).dy;
  }

  // Dynamic scene-driven character motion + Surprise Ta-Da celebration leap!
  getCharacterPose(time) {
    let dx = 0;
    let dy = Math.sin(time * 2.1) * 3.2;
    let rot = 0;
    let scale = 1;

    switch (this.sceneId) {
      case 'disco': {
        // Funky beat-synced disco dance groove!
        const beat = time * 5.6;
        dx = Math.sin(beat) * 18;
        dy = -Math.abs(Math.sin(beat)) * 18;
        rot = Math.sin(beat * 0.5) * 0.062;
        scale = 1 + Math.abs(Math.sin(beat)) * 0.025;
        break;
      }
      case 'blizzard': {
        // Rapid chilly Arctic shiver + leaning slightly into the wind!
        dx = Math.sin(time * 44) * 3.8;
        dy = Math.sin(time * 2.8) * 3 + Math.cos(time * 38) * 1.4;
        rot = 0.022 + Math.sin(time * 32) * 0.014;
        break;
      }
      case 'space': {
        // Weightless dreamy zero-gravity floating!
        dx = Math.sin(time * 1.15) * 14;
        dy = Math.sin(time * 1.65) * 22 - 12;
        rot = Math.sin(time * 0.95) * 0.068;
        break;
      }
      case 'beach': {
        // Relaxed sunny tropical island sway!
        dx = Math.sin(time * 1.9) * 10;
        dy = Math.sin(time * 3.8) * 4.5;
        rot = Math.sin(time * 1.9) * 0.032;
        break;
      }
      case 'gingerbread': {
        // Playful candy-land bounce!
        dy = -Math.abs(Math.sin(time * 3.4)) * 9;
        rot = Math.sin(time * 3.4) * 0.025;
        break;
      }
      case 'fireplace': {
        // Warm cozy fireside rock
        rot = Math.sin(time * 1.5) * 0.02;
        dy = Math.sin(time * 1.8) * 3.5;
        break;
      }
    }

    // Joyful chuckle bounce
    if (this.chuckleBounce > 0) {
      dy += Math.sin(this.chuckleBounce * Math.PI) * -11;
    }

    // Big playful Surprise Ta-Da celebration pop & wiggle!
    if (this.surpriseAnim > 0) {
      const p = 1 - this.surpriseAnim; // 0 -> 1
      const env = Math.sin(p * Math.PI);
      dy -= env * 34;
      rot += Math.sin(p * Math.PI * 4) * 0.095 * env;
      scale *= 1 + env * 0.11;
    }

    return { dx, dy, rot, scale };
  }

  drawBackdrop(ctx, time) {
    ctx.save();

    // 1. Single fast GPU blit of the cached static backdrop for the current scene!
    const cache = this._ensureBackdropCache(this.sceneId);
    if (cache) {
      ctx.drawImage(cache, 0, 0);
      this._cacheStats.backdropBlits++;
    }

    // 2. Draw ONLY the lightweight animated elements for the active scene
    switch (this.sceneId) {
      case 'blizzard':
        this._drawBlizzardAnim(ctx, time);
        break;
      case 'space':
        this._drawSpaceAnim(ctx, time);
        break;
      case 'beach':
        this._drawBeachAnim(ctx, time);
        break;
      case 'starry':
        this._drawStarryAnim(ctx, time);
        break;
      case 'fireplace':
        this._drawFireplaceAnim(ctx, time);
        break;
      case 'gingerbread':
        this._drawGingerbreadAnim(ctx, time);
        break;
      case 'disco':
        this._drawDiscoAnim(ctx, time);
        break;
      case 'aurora':
        this._drawAuroraAnim(ctx, time);
        break;
      case 'salon':
      default:
        this._drawSalonAnim(ctx, time);
        break;
    }

    // Festive string lights across top for cozy indoor/candy scenes
    if (this.sceneId === 'salon' || this.sceneId === 'fireplace' || this.sceneId === 'gingerbread') {
      this._drawStringLights(ctx, time);
    }

    // Foreground gentle snow (except indoor fireplace, sunny beach, and outer space)
    if (this.snowEnabled && this.sceneId !== 'fireplace' && this.sceneId !== 'beach' && this.sceneId !== 'space' && this.sceneId !== 'blizzard') {
      this._drawSnowflakes(ctx, 1);
    }
    ctx.restore();
  }

  // Batched twinkling stars (4 draw calls total, zero per-star CSS string allocations!)
  _drawTwinklingStars(ctx, time, speed, styles, rMul = 1, spaceStretch = false) {
    const stars = this.stars;
    const len = stars.length;
    for (let b = 0; b < 4; b++) {
      ctx.fillStyle = styles[b];
      ctx.beginPath();
      let any = false;
      for (let i = 0; i < len; i++) {
        const s = stars[i];
        const norm = 0.5 + 0.5 * Math.sin(time * speed + s.phase);
        const bucket = norm < 0.25 ? 0 : norm < 0.5 ? 1 : norm < 0.75 ? 2 : 3;
        if (bucket !== b) continue;
        const sy = spaceStretch ? (s.y * 1.55) % 880 : s.y;
        const r = s.r * rMul;
        ctx.moveTo(s.x + r, sy);
        ctx.arc(s.x, sy, r, 0, PI2);
        any = true;
      }
      if (any) ctx.fill();
    }
  }

  // Optional foreground atmosphere drawn OVER Santa (fierce blizzard snow gusts, disco light sparkles!)
  drawForegroundAtmosphere(ctx, time) {
    if (this.sceneId === 'blizzard') {
      ctx.save();
      // Blowing wind streaks across foreground (batched into 1 stroke call!)
      ctx.strokeStyle = 'rgba(224, 244, 255, 0.28)';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const x = ((time * 520 + i * 240) % 1160) - 180;
        const y = 110 + ((i * 113) % 720);
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 65, y - 10, x + 135, y + 8);
      }
      ctx.stroke();

      // Fast blowing snowballs/flakes in foreground (batched into 3 alpha buckets!)
      for (let b = 0; b < 3; b++) {
        ctx.fillStyle = BLIZZ_FG_STYLES[b];
        ctx.beginPath();
        let any = false;
        for (let i = 0; i < 40; i++) {
          const f = this.blizzardFlakes[i];
          if (f.bucket !== b) continue;
          ctx.moveTo(f.x + f.r * 1.45, f.y);
          ctx.ellipse(f.x, f.y, f.r * 1.45, f.r * 0.85, 0.2, 0, PI2);
          any = true;
        }
        if (any) ctx.fill();
      }
      ctx.restore();
    } else if (this.sceneId === 'disco') {
      ctx.save();
      // Floating glowing bokeh disco dots dancing across foreground
      const cols = ['#f472b6', '#38bdf8', '#facc15', '#34d399', '#c084fc'];
      for (let i = 0; i < 14; i++) {
        const x = (i * 73 + Math.sin(time * 2.1 + i) * 65 + 900) % 900;
        const y = (i * 97 + Math.cos(time * 1.9 + i * 1.3) * 55 + 900) % 900;
        const pulse = 0.22 + 0.22 * Math.sin(time * 7 + i * 1.7);
        ctx.fillStyle = cols[i % cols.length];
        ctx.globalAlpha = pulse;
        ctx.beginPath();
        ctx.arc(x, y, 8 + (i % 3) * 5, 0, PI2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // ==================== STATIC SCENE CACHES + LIGHTWEIGHT ANIMATORS ====================

  _renderStaticSalon(ctx) {
    // Cozy warm wood-paneled North Pole barbershop wall
    const wallGrad = ctx.createLinearGradient(0, 0, 0, 900);
    wallGrad.addColorStop(0, '#1f5a5e');
    wallGrad.addColorStop(0.65, '#17444b');
    wallGrad.addColorStop(1, '#102e35');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, 900, 900);

    // Subtle candy-cane vertical wallpaper stripes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    for (let x = 0; x < 900; x += 64) {
      ctx.fillRect(x, 0, 32, 900);
    }

    // Arched frosty window behind Santa showing snowy North Pole night
    ctx.save();
    ctx.beginPath();
    ctx.arc(450, 355, 290, Math.PI, 0, false);
    ctx.lineTo(740, 740);
    ctx.lineTo(160, 740);
    ctx.closePath();

    const skyGrad = ctx.createLinearGradient(450, 70, 450, 700);
    skyGrad.addColorStop(0, '#0d2647');
    skyGrad.addColorStop(0.55, '#1d5285');
    skyGrad.addColorStop(1, '#79c2e8');
    ctx.fillStyle = skyGrad;
    ctx.fill();

    ctx.clip();

    // Moon
    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.arc(635, 195, 40, 0, PI2);
    ctx.fill();

    // Snowy hills & tiny pine silhouettes
    ctx.fillStyle = '#d7effa';
    ctx.beginPath();
    ctx.ellipse(290, 680, 260, 120, 0, 0, PI2);
    ctx.ellipse(640, 695, 280, 120, 0, 0, PI2);
    ctx.fill();

    this._drawTinyPine(ctx, 225, 585, 0.9);
    this._drawTinyPine(ctx, 275, 600, 0.65);
    this._drawTinyPine(ctx, 665, 595, 0.85);
    this._drawTinyPine(ctx, 710, 610, 0.6);
    ctx.restore();

    // Wooden window arch frame
    ctx.strokeStyle = '#d89b52';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(450, 355, 290, Math.PI, 0, false);
    ctx.lineTo(740, 740);
    ctx.lineTo(160, 740);
    ctx.closePath();
    ctx.stroke();

    // Static barber pole glass cylinder bases & gold caps/orbs (stripes animate inside glass!)
    this._drawBarberPoleFrame(ctx, 78, 250, 44, 340);
    this._drawBarberPoleFrame(ctx, 822, 250, 44, 340);

    // Wooden wainscoting bottom shelf
    const woodGrad = ctx.createLinearGradient(0, 715, 0, 900);
    woodGrad.addColorStop(0, '#7c4724');
    woodGrad.addColorStop(1, '#4c2812');
    ctx.fillStyle = woodGrad;
    ctx.fillRect(0, 725, 900, 175);
    ctx.fillStyle = '#c48342';
    ctx.fillRect(0, 718, 900, 14);
  }

  _drawSalonAnim(ctx, time) {
    // 1. Twinkling stars, window snow & window panes inside arch
    ctx.save();
    ctx.beginPath();
    ctx.arc(450, 355, 281, Math.PI, 0, false);
    ctx.lineTo(731, 718);
    ctx.lineTo(169, 718);
    ctx.closePath();
    ctx.clip();

    this._drawTwinklingStars(ctx, time, 2.5, STAR_WARM_STYLES, 1, false);

    if (this.snowEnabled) {
      this._drawSnowflakes(ctx, 0.9);
    }

    // Translucent window panes over snow
    ctx.strokeStyle = 'rgba(255, 245, 226, 0.35)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(450, 65);
    ctx.lineTo(450, 718);
    ctx.moveTo(160, 390);
    ctx.lineTo(740, 390);
    ctx.stroke();
    ctx.restore();

    // 2. Animated candy-cane stripes inside left & right barber poles
    this._drawBarberPoleStripes(ctx, 78, 250, 44, 340, time);
    this._drawBarberPoleStripes(ctx, 822, 250, 44, 340, -time);
  }

  _drawTinyPine(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = '#205c4a';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -68 + i * 22);
      ctx.lineTo(-28 - i * 8, -22 + i * 24);
      ctx.lineTo(28 + i * 8, -22 + i * 24);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  _drawBarberPoleFrame(ctx, cx, topY, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, topY, w, h, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Gold caps
    ctx.fillStyle = '#eab308';
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2 - 5, topY - 12, w + 10, 18, 8);
    ctx.roundRect(cx - w / 2 - 5, topY + h - 6, w + 10, 18, 8);
    ctx.fill();
    ctx.stroke();
    // Top gold orb
    ctx.beginPath();
    ctx.arc(cx, topY - 22, 12, 0, PI2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawBarberPoleStripes(ctx, cx, topY, w, h, time) {
    const x0 = cx - w / 2;
    const innerTop = topY + 6;
    const innerH = h - 12;

    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, innerTop, w, innerH);
    ctx.clip();

    // Clean white glass background (since static cache has white too, repainting only visible rect is super cheap)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x0, innerTop, w, innerH);

    // Animated candy-cane spiral stripes (batched into 2 strokes: red + green!)
    const offset = ((time * 36) % 60 + 60) % 60;
    ctx.lineWidth = 18;

    ctx.strokeStyle = '#e02f3c';
    ctx.beginPath();
    for (let y = topY - 120; y < topY + h + 120; y += 60) {
      ctx.moveTo(cx - w, y + offset);
      ctx.lineTo(cx + w, y + offset + 38);
    }
    ctx.stroke();

    ctx.strokeStyle = '#1f8a5b';
    ctx.beginPath();
    for (let y = topY - 120; y < topY + h + 120; y += 60) {
      ctx.moveTo(cx - w, y + offset + 30);
      ctx.lineTo(cx + w, y + offset + 68);
    }
    ctx.stroke();

    // Cached cylindrical glass gloss sprite (works cleanly on both main canvas & Selfie offscreen canvas!)
    if (!this._barberGlossSprite) {
      const sp = _createOffscreen(44, 1);
      if (sp) {
        const sg = sp.getContext('2d');
        const shine = sg.createLinearGradient(0, 0, 44, 0);
        shine.addColorStop(0, 'rgba(0,0,0,0.16)');
        shine.addColorStop(0.28, 'rgba(255,255,255,0.45)');
        shine.addColorStop(0.55, 'rgba(255,255,255,0)');
        shine.addColorStop(1, 'rgba(0,0,0,0.22)');
        sg.fillStyle = shine;
        sg.fillRect(0, 0, 44, 1);
        this._barberGlossSprite = sp;
      }
    }
    if (this._barberGlossSprite) {
      ctx.drawImage(this._barberGlossSprite, x0, innerTop, w, innerH);
    }
    ctx.restore();
  }

  _renderStaticBlizzard(ctx) {
    // Dramatic icy blue-grey Arctic storm sky
    const grad = ctx.createLinearGradient(0, 0, 0, 900);
    grad.addColorStop(0, '#1e3a5f');
    grad.addColorStop(0.5, '#47769b');
    grad.addColorStop(1, '#cbe7f7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 900);

    // Distant icy mountain peaks
    ctx.fillStyle = '#7ba8c7';
    ctx.beginPath();
    ctx.moveTo(0, 720);
    ctx.lineTo(190, 410);
    ctx.lineTo(390, 660);
    ctx.lineTo(620, 380);
    ctx.lineTo(860, 680);
    ctx.lineTo(900, 620);
    ctx.lineTo(900, 900);
    ctx.lineTo(0, 900);
    ctx.closePath();
    ctx.fill();

    // Sweeping snowy drifts
    ctx.fillStyle = '#e8f6ff';
    ctx.beginPath();
    ctx.ellipse(260, 825, 430, 150, -0.05, 0, PI2);
    ctx.ellipse(690, 845, 420, 155, 0.04, 0, PI2);
    ctx.fill();
  }

  _drawBlizzardAnim(ctx, time) {
    // Frosted pine trees bending in the fierce blizzard gale!
    const bend = 0.24 + Math.sin(time * 4.2) * 0.08;
    const trees = [[115, 760, 1.45], [205, 780, 1.0], [745, 755, 1.35], [835, 785, 0.95]];
    for (let t = 0; t < trees.length; t++) {
      const [tx, ty, sc] = trees[t];
      ctx.save();
      ctx.translate(tx, ty);
      ctx.transform(1, 0, bend, 1, 0, 0); // wind shear!
      ctx.scale(sc, sc);
      ctx.fillStyle = '#2d5e66';
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        ctx.moveTo(0, -110 + i * 30);
        ctx.lineTo(-42 - i * 10, -40 + i * 32);
        ctx.lineTo(42 + i * 10, -40 + i * 32);
        ctx.closePath();
      }
      ctx.fill();
      // Snow-dusted pine boughs
      ctx.fillStyle = '#eef8ff';
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        ctx.moveTo(0, -110 + i * 30);
        ctx.lineTo(-18 - i * 4, -84 + i * 30);
        ctx.lineTo(18 + i * 4, -84 + i * 30);
        ctx.closePath();
      }
      ctx.fill();
      ctx.restore();
    }

    // Background blowing snow particles (batched into 3 alpha buckets!)
    for (let b = 0; b < 3; b++) {
      ctx.fillStyle = BLIZZ_BG_STYLES[b];
      ctx.beginPath();
      let any = false;
      for (let i = 40; i < this.blizzardFlakes.length; i++) {
        const f = this.blizzardFlakes[i];
        if (f.bucket !== b) continue;
        ctx.moveTo(f.x + f.r, f.y);
        ctx.arc(f.x, f.y, f.r, 0, PI2);
        any = true;
      }
      if (any) ctx.fill();
    }
  }

  _renderStaticSpace(ctx) {
    // Deep galactic cosmos gradient
    const grad = ctx.createRadialGradient(450, 380, 60, 450, 450, 650);
    grad.addColorStop(0, '#2a1659');
    grad.addColorStop(0.55, '#110f33');
    grad.addColorStop(1, '#050816');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 900);

    // Colorful cosmic nebula clouds
    for (const [nx, ny, r, col] of [
      [210, 260, 230, 'rgba(236, 72, 153, 0.2)'],
      [710, 320, 250, 'rgba(56, 189, 248, 0.2)'],
      [480, 680, 260, 'rgba(168, 85, 247, 0.18)'],
    ]) {
      const ng = ctx.createRadialGradient(nx, ny, 10, nx, ny, r);
      ng.addColorStop(0, col);
      ng.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(nx, ny, r, 0, PI2);
      ctx.fill();
    }

    this._ensureSpaceSprites();
  }

  _drawSpaceAnim(ctx, time) {
    // Twinkling stars (batched into 4 calls)
    this._drawTwinklingStars(ctx, time, 3.1, STAR_WHITE_STYLES, 1.15, true);

    // Cached floating planets (0 radial gradients per frame!)
    this._ensureSpaceSprites();
    if (this._spacePlanet1) {
      ctx.drawImage(this._spacePlanet1, 155 - 120, 200 + Math.sin(time * 0.9) * 10 - 75);
    }
    if (this._spacePlanet2) {
      ctx.drawImage(this._spacePlanet2, 760 - 48, 180 + Math.cos(time * 0.8) * 8 - 48);
    }

    // Shooting holiday comet streaking across sky!
    const cometT = (time * 0.28) % 1;
    const cx = -120 + cometT * 1140;
    const cy = 95 + cometT * 170;
    const tail = ctx.createLinearGradient(cx, cy, cx - 120, cy - 24);
    tail.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
    tail.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.strokeStyle = tail;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - 120, cy - 24);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, PI2);
    ctx.fill();
  }

  _renderStaticBeach(ctx) {
    // Bright sunny tropical sky
    const sky = ctx.createLinearGradient(0, 0, 0, 620);
    sky.addColorStop(0, '#0ea5e9');
    sky.addColorStop(0.6, '#7dd3fc');
    sky.addColorStop(1, '#fef3c7');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 900, 640);

    // Sparkling turquoise ocean
    const sea = ctx.createLinearGradient(0, 550, 0, 740);
    sea.addColorStop(0, '#0284c7');
    sea.addColorStop(1, '#2dd4bf');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 550, 900, 210);

    // Solid golden sand base + curved shore
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(0, 750, 900, 150);
    ctx.beginPath();
    ctx.ellipse(450, 845, 620, 155, 0, 0, PI2);
    ctx.fill();
  }

  _drawBeachAnim(ctx, time) {
    // Radiant spinning cartoon sun
    ctx.save();
    ctx.translate(745, 145);
    ctx.rotate(time * 0.35);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      ctx.moveTo(ca * 62, sa * 62);
      ctx.lineTo(ca * 86, sa * 86);
    }
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, 0, 50, 0, PI2);
    ctx.fill();
    ctx.restore();

    // Soft puffy clouds drifting slowly
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    const cloudX = ((time * 16) % 1080) - 120;
    ctx.beginPath();
    ctx.arc(cloudX, 145, 34, 0, PI2);
    ctx.arc(cloudX + 34, 138, 42, 0, PI2);
    ctx.arc(cloudX + 74, 146, 30, 0, PI2);
    ctx.fill();

    // Gentle animated white wave foam
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let row = 0; row < 2; row++) {
      const baseY = 605 + row * 56;
      for (let x = 0; x <= 900; x += 30) {
        const y = baseY + Math.sin(x * 0.025 + time * 2.4 + row * 2) * 8;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    // Festive palm tree on the left swaying gently with twinkling Christmas bulbs!
    ctx.save();
    const sway = Math.sin(time * 2.1) * 0.05;
    ctx.translate(92, 810);
    ctx.rotate(sway);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 28;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(38, -260, 78, -510);
    ctx.stroke();

    // Fronds
    ctx.translate(78, -510);
    ctx.fillStyle = '#16a34a';
    for (const ang of [-2.4, -1.7, -0.9, -0.15, 0.55]) {
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(75, -36, 148, 12);
      ctx.quadraticCurveTo(72, 10, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    // Red & gold holiday ornaments hanging from the palm!
    const bulbs = [[58, 18, '#ef4444'], [-48, 22, '#facc15'], [102, 26, '#38bdf8']];
    for (const [bx, by, bc] of bulbs) {
      ctx.fillStyle = bc;
      ctx.beginPath();
      ctx.arc(bx, by, 10, 0, PI2);
      ctx.fill();
    }
    ctx.restore();
  }

  _renderStaticStarry(ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 900);
    grad.addColorStop(0, '#09112b');
    grad.addColorStop(0.55, '#19356e');
    grad.addColorStop(1, '#30629c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 900);

    // Big glowing full moon
    const moonGlow = ctx.createRadialGradient(710, 165, 25, 710, 165, 160);
    moonGlow.addColorStop(0, 'rgba(255, 248, 200, 0.95)');
    moonGlow.addColorStop(0.4, 'rgba(255, 238, 165, 0.3)');
    moonGlow.addColorStop(1, 'rgba(255, 238, 165, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(710, 165, 160, 0, PI2);
    ctx.fill();

    ctx.fillStyle = '#fff8d4';
    ctx.beginPath();
    ctx.arc(710, 165, 58, 0, PI2);
    ctx.fill();

    // Snowy hills
    ctx.fillStyle = '#e6f6ff';
    ctx.beginPath();
    ctx.ellipse(240, 860, 420, 150, 0, 0, PI2);
    ctx.ellipse(720, 880, 420, 160, 0, 0, PI2);
    ctx.fill();
  }

  _drawStarryAnim(ctx, time) {
    // Cute tiny distant sleigh silhouette gliding across the sky!
    const sx = ((time * 42) % 1060) - 80;
    const sy = 165 + Math.sin(time * 2.2) * 14;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
    ctx.beginPath();
    ctx.roundRect(sx, sy, 26, 10, 4);
    ctx.arc(sx + 38, sy - 2, 5, 0, PI2);
    ctx.arc(sx + 54, sy - 4, 5, 0, PI2);
    ctx.fill();

    this._drawTwinklingStars(ctx, time, 2.8, STAR_GOLD_STYLES, 1.2, false);
  }

  _renderStaticFireplace(ctx) {
    const grad = ctx.createRadialGradient(450, 560, 60, 450, 450, 650);
    grad.addColorStop(0, '#9c3a18');
    grad.addColorStop(0.55, '#591e14');
    grad.addColorStop(1, '#2b0f12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 900);

    // Warm brick pattern (176 bricks rendered ONCE into static cache!)
    ctx.fillStyle = 'rgba(255, 185, 110, 0.06)';
    for (let row = 0; row < 16; row++) {
      const offset = (row % 2) * 50;
      for (let col = -1; col < 10; col++) {
        ctx.fillRect(col * 100 + offset, row * 58, 92, 48);
      }
    }

    // Mantle & hanging stockings on left/right
    ctx.fillStyle = '#6b3319';
    ctx.fillRect(0, 155, 900, 32);
    this._drawStocking(ctx, 130, 185, '#dc2626');
    this._drawStocking(ctx, 770, 185, '#16a34a');
  }

  _drawFireplaceAnim(ctx, time) {
    // Flickering firelight glow using cached radial texture (0 radial gradients per frame!)
    const flicker = 0.49 + Math.sin(time * 9) * 0.04 + Math.cos(time * 14) * 0.03;
    const glowTex = this._ensureFireGlowCache();
    if (glowTex) {
      ctx.save();
      ctx.globalAlpha = flicker;
      ctx.drawImage(glowTex, 0, 0, 900, 900);
      ctx.restore();
    }
  }

  _drawStocking(ctx, x, y, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-24, 14, 48, 86, 14);
    ctx.roundRect(-42, 72, 66, 38, 18);
    ctx.fill();
    ctx.fillStyle = '#fff9ee';
    ctx.beginPath();
    ctx.roundRect(-30, 0, 60, 26, 10);
    ctx.fill();
    ctx.restore();
  }

  _renderStaticGingerbread(ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 900);
    grad.addColorStop(0, '#ffd6e7');
    grad.addColorStop(0.55, '#ffeaf2');
    grad.addColorStop(1, '#ffd9a8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 900);

    // Static lollipop sticks
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(115, 310); ctx.lineTo(115, 900);
    ctx.moveTo(785, 290); ctx.lineTo(785, 900);
    ctx.moveTo(140, 580); ctx.lineTo(140, 900);
    ctx.moveTo(765, 575); ctx.lineTo(765, 900);
    ctx.stroke();
  }

  _drawGingerbreadAnim(ctx, time) {
    const pops = [
      { x: 115, y: 310, r: 58, c1: '#ef4444' },
      { x: 785, y: 290, r: 64, c1: '#10b981' },
      { x: 140, y: 580, r: 42, c1: '#3b82f6' },
      { x: 765, y: 575, r: 46, c1: '#ec4899' },
    ];
    const rot = time * 0.4;
    for (let pIdx = 0; pIdx < pops.length; pIdx++) {
      const p = pops[pIdx];
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(rot);
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, PI2);
      ctx.fill();
      ctx.fillStyle = p.c1;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, p.r, (i * Math.PI) / 3, (i * Math.PI) / 3 + Math.PI / 6);
        ctx.closePath();
      }
      ctx.fill();
      ctx.restore();
    }
  }

  _renderStaticDisco(ctx) {
    const grad = ctx.createLinearGradient(0, 0, 900, 900);
    grad.addColorStop(0, '#1e0b36');
    grad.addColorStop(0.5, '#3b0d59');
    grad.addColorStop(1, '#121a4d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 900);

    // Hanging string & disco ball base sphere (radial gradient cached once!)
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(450, 0);
    ctx.lineTo(450, 56);
    ctx.stroke();

    const ballGrad = ctx.createRadialGradient(435, 76, 8, 450, 88, 42);
    ballGrad.addColorStop(0, '#ffffff');
    ballGrad.addColorStop(0.55, '#cbd5e1');
    ballGrad.addColorStop(1, '#475569');
    ctx.fillStyle = ballGrad;
    ctx.beginPath();
    ctx.arc(450, 88, 40, 0, PI2);
    ctx.fill();
  }

  _drawDiscoAnim(ctx, time) {
    // Pulsing neon dance floor grid at bottom!
    const pulse = 0.5 + 0.5 * Math.sin(time * 11.2);
    const tileColors = ['#ec4899', '#38bdf8', '#facc15', '#a855f7', '#34d399'];
    const phase = Math.floor(time * 3);
    const aEven = 0.16 + pulse * 0.22;
    const aOdd = 0.16 + (1 - pulse) * 0.16;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 9; col++) {
        ctx.fillStyle = tileColors[(row * 3 + col + phase) % 5];
        ctx.globalAlpha = (row + col) % 2 === 0 ? aEven : aOdd;
        ctx.fillRect(col * 102, 725 + row * 60, 96, 54);
      }
    }
    ctx.globalAlpha = 1;

    // Sweeping colorful party spotlight beams
    const beamColors = ['rgba(255,60,150,0.26)', 'rgba(56,189,248,0.26)', 'rgba(250,204,21,0.24)', 'rgba(52,211,153,0.24)'];
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(450, 86);
      ctx.rotate(Math.sin(time * (1.8 + i * 0.45) + i * 1.6) * 0.92);
      ctx.fillStyle = beamColors[i];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-105, 920);
      ctx.lineTo(105, 920);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Shimmering mirrored tiles rotating across disco ball
    ctx.save();
    ctx.beginPath();
    ctx.arc(450, 88, 39, 0, PI2);
    ctx.clip();
    const spinOff = (time * 32) % 16;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    for (let ry = 54; ry <= 122; ry += 14) {
      const rowBit = Math.floor(ry / 14);
      for (let rx = 406 + spinOff; rx <= 496; rx += 16) {
        if ((Math.floor(rx / 16) + rowBit) % 2 === 0) {
          ctx.fillRect(rx, ry, 10, 10);
        }
      }
    }
    ctx.restore();
  }

  _renderStaticAurora(ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 900);
    grad.addColorStop(0, '#071426');
    grad.addColorStop(0.6, '#0d2b45');
    grad.addColorStop(1, '#16425b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 900);
  }

  _drawAuroraAnim(ctx, time) {
    // Cache the 3 vertical aurora linear gradients per-context (eliminates 3 gradient allocations per frame!)
    let grads = this._auroraGradCtx === ctx ? this._auroraGrads : null;
    if (!grads) {
      const stops = [
        ['rgba(52, 211, 153, 0.42)', 'rgba(52, 211, 153, 0)'],
        ['rgba(56, 189, 248, 0.36)', 'rgba(56, 189, 248, 0)'],
        ['rgba(168, 85, 247, 0.32)', 'rgba(168, 85, 247, 0)'],
      ];
      grads = stops.map(([c0, c1], layer) => {
        const baseY = 180 + layer * 90;
        const ag = ctx.createLinearGradient(0, baseY - 60, 0, baseY + 180);
        ag.addColorStop(0, c0);
        ag.addColorStop(1, c1);
        return ag;
      });
      if (!this._auroraGrads) {
        this._auroraGrads = grads;
        this._auroraGradCtx = ctx;
      }
    }

    // Ribbons of northern lights
    for (let layer = 0; layer < 3; layer++) {
      const baseY = 180 + layer * 90;
      const tOff = time * (0.9 + layer * 0.3) + layer;
      ctx.beginPath();
      ctx.moveTo(0, baseY);
      for (let x = 0; x <= 900; x += 45) {
        ctx.lineTo(x, baseY + Math.sin(x * 0.008 + tOff) * 58);
      }
      ctx.lineTo(900, baseY + 180);
      ctx.lineTo(0, baseY + 180);
      ctx.closePath();
      ctx.fillStyle = grads[layer];
      ctx.fill();
    }

    this._drawTwinklingStars(ctx, time, 2.2, STAR_WHITE_STYLES, 1, false);
  }

  _drawStringLights(ctx, time) {
    ctx.save();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-10, 24);
    ctx.quadraticCurveTo(225, 86, 450, 38);
    ctx.quadraticCurveTo(675, 86, 910, 24);
    ctx.stroke();

    // 1. All 13 bulb sockets in ONE batched fill call!
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    for (let i = 0; i < STRING_LIGHT_BULBS.length; i++) {
      const b = STRING_LIGHT_BULBS[i];
      ctx.rect(b.x - 4, b.y - 2, 8, 8);
    }
    ctx.fill();

    // 2. Twinkling glows + colorful bulbs (bulbs batched by color into 5 fill calls!)
    for (let i = 0; i < STRING_LIGHT_BULBS.length; i++) {
      const b = STRING_LIGHT_BULBS[i];
      const glow = 0.55 + 0.45 * Math.sin(time * 3.5 + i * 0.9);
      ctx.fillStyle = b.color;
      ctx.globalAlpha = glow * 0.35;
      ctx.beginPath();
      ctx.arc(b.x, b.y + 12, 22, 0, PI2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    for (let cIdx = 0; cIdx < 5; cIdx++) {
      ctx.fillStyle = STRING_LIGHT_BULBS[cIdx].color;
      ctx.beginPath();
      for (let i = cIdx; i < STRING_LIGHT_BULBS.length; i += 5) {
        const b = STRING_LIGHT_BULBS[i];
        ctx.moveTo(b.x + 8, b.y + 13);
        ctx.ellipse(b.x, b.y + 13, 8, 11, 0, 0, PI2);
      }
      ctx.fill();
    }

    // 3. Batched glossy highlights on all 13 bulbs in 1 fill call!
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    for (let i = 0; i < STRING_LIGHT_BULBS.length; i++) {
      const b = STRING_LIGHT_BULBS[i];
      ctx.moveTo(b.x - 0.3, b.y + 10);
      ctx.ellipse(b.x - 2.5, b.y + 10, 2.2, 4, -0.2, 0, PI2);
    }
    ctx.fill();
    ctx.restore();
  }

  // Batched snowflakes (3 draw calls total instead of 56, zero CSS string allocations!)
  _drawSnowflakes(ctx, alphaMul = 1) {
    const styles = alphaMul < 0.95 ? SNOW_STYLES_09 : SNOW_STYLES_1;
    const flakes = this.snowflakes;
    const len = flakes.length;
    for (let b = 0; b < 3; b++) {
      ctx.fillStyle = styles[b];
      ctx.beginPath();
      let any = false;
      for (let i = 0; i < len; i++) {
        const f = flakes[i];
        if (f.bucket !== b) continue;
        ctx.moveTo(f.x + f.r, f.y);
        ctx.arc(f.x, f.y, f.r, 0, PI2);
        any = true;
      }
      if (any) ctx.fill();
    }
  }

  // Draws Santa's shoulders, velvet suit, neck, ears, and head base (1 GPU texture blit from offscreen cache!)
  drawBodyAndHeadBase(ctx, offsetY) {
    if (this._bodyCache) {
      ctx.drawImage(this._bodyCache, BODY_CACHE_X, BODY_CACHE_Y + offsetY);
      this._cacheStats.bodyBlits++;
      return;
    }
    ctx.save();
    if (offsetY !== 0) ctx.translate(0, offsetY);
    this._renderBodyAndHeadBaseDirect(ctx);
    ctx.restore();
  }

  _traceTorsoPath(ctx) {
    ctx.beginPath();
    ctx.moveTo(155, 920);
    ctx.quadraticCurveTo(175, 645, 345, 615);
    ctx.lineTo(555, 615);
    ctx.quadraticCurveTo(725, 645, 745, 920);
    ctx.closePath();
  }

  _drawOutfitBody(ctx) {
    const { cx } = SANTA_GEO;
    const outfit = this.outfitId || 'classic';

    // Superhero cape sits right behind shoulders
    if (outfit === 'superhero') {
      const capeGrad = ctx.createLinearGradient(cx, 610, cx, 920);
      capeGrad.addColorStop(0, '#dc2626');
      capeGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = capeGrad;
      ctx.beginPath();
      ctx.moveTo(142, 920);
      ctx.quadraticCurveTo(156, 635, 330, 612);
      ctx.lineTo(570, 612);
      ctx.quadraticCurveTo(744, 635, 758, 920);
      ctx.closePath();
      ctx.fill();
    }

    ctx.save();
    this._traceTorsoPath(ctx);
    ctx.clip();

    switch (outfit) {
      case 'pajamas': {
        // Cozy winter-sky & candy-striped flannel pajama shirt
        const pjGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        pjGrad.addColorStop(0, '#0ea5e9');
        pjGrad.addColorStop(1, '#0284c7');
        ctx.fillStyle = pjGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Crisp vertical flannel stripes (cream + festive red pinstripes)
        for (let sx = 165; sx <= 735; sx += 44) {
          ctx.fillStyle = 'rgba(255, 251, 240, 0.88)';
          ctx.fillRect(sx, 610, 14, 315);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.78)';
          ctx.fillRect(sx + 18, 610, 6, 315);
        }

        // White piping center placket
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(cx - 18, 635, 36, 285);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 18, 645);
        ctx.lineTo(cx - 18, 920);
        ctx.moveTo(cx + 18, 645);
        ctx.lineTo(cx + 18, 920);
        ctx.stroke();

        // Cozy chest pocket on Santa's left (viewer right) with moon & star!
        ctx.fillStyle = '#0369a1';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(545, 742, 86, 86, [6, 6, 24, 24]);
        ctx.fill();
        ctx.stroke();
        // Little crescent moon on pocket
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(588, 785, 16, 0, PI2);
        ctx.fill();
        ctx.fillStyle = '#0369a1';
        ctx.beginPath();
        ctx.arc(595, 780, 14, 0, PI2);
        ctx.fill();
        // Tiny star
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(605, 772, 4, 0, PI2);
        ctx.fill();

        // Pearl pajama buttons
        for (const by of [718, 792, 864]) {
          ctx.fillStyle = '#fffbeb';
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, by, 10, 0, PI2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }

      case 'plaid-pjs': {
        // Warm red & charcoal buffalo plaid flannel pajamas
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(150, 610, 600, 315);

        // Dark charcoal horizontal & vertical buffalo checks
        ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
        for (let sx = 160; sx < 760; sx += 76) {
          ctx.fillRect(sx, 610, 38, 315);
        }
        for (let sy = 620; sy < 925; sy += 76) {
          ctx.fillRect(150, sy, 600, 38);
        }
        // Subtle cream accent thread lines
        ctx.strokeStyle = 'rgba(254, 243, 199, 0.42)';
        ctx.lineWidth = 3;
        for (let sx = 178; sx < 760; sx += 76) {
          ctx.beginPath();
          ctx.moveTo(sx, 610);
          ctx.lineTo(sx, 925);
          ctx.stroke();
        }
        for (let sy = 638; sy < 925; sy += 76) {
          ctx.beginPath();
          ctx.moveTo(150, sy);
          ctx.lineTo(750, sy);
          ctx.stroke();
        }

        // Cream Henley center placket & wood buttons
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(cx - 22, 625, 44, 195, 14);
        ctx.fill();
        ctx.stroke();
        for (const by of [700, 750, 796]) {
          ctx.fillStyle = '#78350f';
          ctx.beginPath();
          ctx.arc(cx, by, 9, 0, PI2);
          ctx.fill();
        }
        break;
      }

      case 'ugly-sweater': {
        // Chunky knitted emerald-green holiday sweater
        const swGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        swGrad.addColorStop(0, '#16a34a');
        swGrad.addColorStop(1, '#15803d');
        ctx.fillStyle = swGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Red knitted upper yoke stripe
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(150, 682, 600, 64);

        // Gold zigzag fair-isle trim lines
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 7;
        ctx.lineJoin = 'round';
        for (const zy of [684, 746, 868]) {
          ctx.beginPath();
          for (let zx = 150; zx <= 750; zx += 28) {
            ctx.lineTo(zx, zy + ((zx / 28) % 2 === 0 ? -9 : 9));
          }
          ctx.stroke();
        }

        // White knit snowflakes across the red band (visible on shoulders!)
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        for (const fx of [240, 330, 570, 660]) {
          const fy = 714;
          ctx.beginPath();
          ctx.moveTo(fx - 14, fy);
          ctx.lineTo(fx + 14, fy);
          ctx.moveTo(fx, fy - 14);
          ctx.lineTo(fx, fy + 14);
          ctx.moveTo(fx - 10, fy - 10);
          ctx.lineTo(fx + 10, fy + 10);
          ctx.moveTo(fx + 10, fy - 10);
          ctx.lineTo(fx - 10, fy + 10);
          ctx.stroke();
        }

        // Big cozy knit Christmas tree motif on lower chest + pom-poms!
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(cx, 760);
        ctx.lineTo(cx + 64, 854);
        ctx.lineTo(cx - 64, 854);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#facc15';
        for (const [ox, oy] of [[cx, 760], [cx - 24, 814], [cx + 22, 822], [cx - 4, 840], [260, 812], [640, 812]]) {
          ctx.beginPath();
          ctx.arc(ox, oy, 9, 0, PI2);
          ctx.fill();
        }
        break;
      }

      case 'hawaiian': {
        // Bright tropical turquoise Aloha shirt
        const alohaGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        alohaGrad.addColorStop(0, '#06b6d4');
        alohaGrad.addColorStop(1, '#0891b2');
        ctx.fillStyle = alohaGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Palm leaf silhouettes
        ctx.fillStyle = 'rgba(22, 163, 74, 0.55)';
        const leaves = [[220, 740, -0.5], [320, 845, 0.4], [610, 715, 0.6], [670, 835, -0.4], [490, 875, 0.2]];
        for (const [lx, ly, rot] of leaves) {
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, 44, 16, 0, 0, PI2);
          ctx.fill();
          ctx.restore();
        }

        // Colorful hibiscus flowers across shoulders & chest
        const flowers = [
          [248, 706, '#fb7185', 22],
          [648, 704, '#f472b6', 23],
          [292, 828, '#facc15', 24],
          [608, 822, '#fb923c', 23],
          [402, 868, '#fb7185', 20],
          [512, 772, '#fde047', 19],
        ];
        for (const [fx, fy, col, r] of flowers) {
          ctx.fillStyle = col;
          for (let p = 0; p < 5; p++) {
            const ang = (p * PI2) / 5;
            ctx.beginPath();
            ctx.arc(fx + Math.cos(ang) * r * 0.62, fy + Math.sin(ang) * r * 0.62, r * 0.52, 0, PI2);
            ctx.fill();
          }
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(fx, fy, r * 0.34, 0, PI2);
          ctx.fill();
        }

        // Sunny yellow casual tee peeking at V-neck
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(cx - 64, 615);
        ctx.lineTo(cx, 738);
        ctx.lineTo(cx + 64, 615);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'spacesuit': {
        // Sleek white & silver North Pole astronaut suit
        const spGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        spGrad.addColorStop(0, '#f8fafc');
        spGrad.addColorStop(0.7, '#e2e8f0');
        spGrad.addColorStop(1, '#cbd5e1');
        ctx.fillStyle = spGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Bold red & blue mission stripes across shoulders
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(150, 712, 175, 22);
        ctx.fillRect(575, 712, 175, 22);
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(150, 740, 175, 14);
        ctx.fillRect(575, 740, 175, 14);

        // Shoulder harness straps
        ctx.fillStyle = '#64748b';
        ctx.fillRect(322, 615, 26, 305);
        ctx.fillRect(552, 615, 26, 305);

        // Glowing chest control unit
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(cx - 72, 742, 144, 96, 18);
        ctx.fill();
        ctx.stroke();

        // Status lights & gauge
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.roundRect(cx - 52, 760, 56, 26, 6);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(cx + 32, 773, 12, 0, PI2);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(cx - 34, 812, 9, 0, PI2);
        ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(cx, 812, 9, 0, PI2);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(cx + 34, 812, 9, 0, PI2);
        ctx.fill();

        // Gold North Pole mission patch on right chest
        ctx.fillStyle = '#1d4ed8';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(622, 818, 28, 0, PI2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(622, 818, 10, 0, PI2);
        ctx.fill();
        break;
      }

      case 'disco-suit': {
        // Glamorous sequined purple & magenta 70s disco jacket!
        const disGrad = ctx.createLinearGradient(200, 620, 700, 920);
        disGrad.addColorStop(0, '#a855f7');
        disGrad.addColorStop(0.5, '#7e22ce');
        disGrad.addColorStop(1, '#581c87');
        ctx.fillStyle = disGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Sparkling sequin dots across jacket
        const seqCols = ['#fde047', '#f472b6', '#38bdf8', '#ffffff'];
        for (let row = 0; row < 8; row++) {
          for (let col = 0; col < 15; col++) {
            const sx = 180 + col * 38 + (row % 2) * 18;
            const sy = 648 + row * 36;
            ctx.fillStyle = seqCols[(row * 5 + col) % seqCols.length];
            ctx.globalAlpha = 0.72;
            ctx.beginPath();
            ctx.arc(sx, sy, 4.5, 0, PI2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        // Open hot-pink satin disco shirt V-neck
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.moveTo(cx - 72, 615);
        ctx.lineTo(cx, 810);
        ctx.lineTo(cx + 72, 615);
        ctx.closePath();
        ctx.fill();

        // Big shiny gold disco butterfly lapels
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 70, 615);
        ctx.lineTo(cx - 145, 705);
        ctx.lineTo(cx - 95, 745);
        ctx.lineTo(cx, 815);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx + 70, 615);
        ctx.lineTo(cx + 145, 705);
        ctx.lineTo(cx + 95, 745);
        ctx.lineTo(cx, 815);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'tuxedo': {
        // Sharp midnight-black tuxedo
        const tuxGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        tuxGrad.addColorStop(0, '#1e293b');
        tuxGrad.addColorStop(1, '#090d16');
        ctx.fillStyle = tuxGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Crisp white dress shirt V
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(cx - 64, 615);
        ctx.lineTo(cx, 855);
        ctx.lineTo(cx + 64, 615);
        ctx.closePath();
        ctx.fill();

        // Glossy satin peak lapels
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 64, 615);
        ctx.lineTo(cx - 122, 692);
        ctx.lineTo(cx - 82, 725);
        ctx.lineTo(cx, 858);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx + 64, 615);
        ctx.lineTo(cx + 122, 692);
        ctx.lineTo(cx + 82, 725);
        ctx.lineTo(cx, 858);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Tuxedo pearl studs
        for (const by of [718, 766, 814]) {
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(cx, by, 7, 0, PI2);
          ctx.fill();
        }

        // Festive red rose boutonniere on lapel!
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(570, 745, 16, 8, -0.5, 0, PI2);
        ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(576, 730, 14, 0, PI2);
        ctx.fill();
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(576, 730, 8, 0.2, 4.8);
        ctx.stroke();
        break;
      }

      case 'superhero': {
        // Bold royal-blue superhero suit!
        const shGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        shGrad.addColorStop(0, '#2563eb');
        shGrad.addColorStop(1, '#1e3a8a');
        ctx.fillStyle = shGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Red cape mantle across top shoulders
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(150, 610);
        ctx.lineTo(750, 610);
        ctx.lineTo(750, 678);
        ctx.quadraticCurveTo(cx, 646, 150, 678);
        ctx.closePath();
        ctx.fill();

        // Golden diamond crest on chest with shiny star!
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 8;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, 720);
        ctx.lineTo(cx + 82, 772);
        ctx.lineTo(cx, 876);
        ctx.lineTo(cx - 82, 772);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Bold "S" / North Star crest inside diamond
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 40 : 18;
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const sx = cx + Math.cos(a) * r;
          const sy = 792 + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fill();

        // Gold cape clasps at shoulders
        for (const gx of [328, 572]) {
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(gx, 662, 18, 0, PI2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }

      case 'elf-tunic': {
        // Bright playful elf tunic with jagged red collar & jingle bells!
        const elfGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        elfGrad.addColorStop(0, '#22c55e');
        elfGrad.addColorStop(1, '#15803d');
        ctx.fillStyle = elfGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Candy-stripe shoulder trim patches
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(150, 818, 600, 102);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(150, 818, 600, 56);
        // Chunky gold elf belt buckle
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(cx - 46, 810, 92, 72, 12);
        ctx.stroke();

        // Jagged red elf capelet collar + gold jingle bells!
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(220, 615);
        ctx.lineTo(680, 615);
        ctx.lineTo(660, 718);
        ctx.lineTo(590, 682);
        ctx.lineTo(530, 738);
        ctx.lineTo(450, 695);
        ctx.lineTo(370, 738);
        ctx.lineTo(310, 682);
        ctx.lineTo(240, 718);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Tiny shiny gold jingle bells at collar tips
        for (const [bx, by] of [[242, 724], [370, 744], [530, 744], [658, 724]]) {
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(bx, by, 12, 0, PI2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }

      case 'hoodie': {
        // Modern frosty sky-blue pullover fleece hoodie
        const hdGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        hdGrad.addColorStop(0, '#38bdf8');
        hdGrad.addColorStop(1, '#0284c7');
        ctx.fillStyle = hdGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Raglan cream sleeves on the outer shoulders
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.moveTo(150, 615);
        ctx.lineTo(295, 615);
        ctx.lineTo(230, 920);
        ctx.lineTo(150, 920);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(750, 615);
        ctx.lineTo(605, 615);
        ctx.lineTo(670, 920);
        ctx.lineTo(750, 920);
        ctx.closePath();
        ctx.fill();

        // Cozy kangaroo pocket seam at bottom
        ctx.fillStyle = '#0369a1';
        ctx.beginPath();
        ctx.roundRect(cx - 115, 838, 230, 95, 28);
        ctx.fill();

        // Big friendly snowflake graphic on chest
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        const sy = 768;
        ctx.beginPath();
        ctx.moveTo(cx - 38, sy);
        ctx.lineTo(cx + 38, sy);
        ctx.moveTo(cx, sy - 38);
        ctx.lineTo(cx, sy + 38);
        ctx.moveTo(cx - 27, sy - 27);
        ctx.lineTo(cx + 27, sy + 27);
        ctx.moveTo(cx + 27, sy - 27);
        ctx.lineTo(cx - 27, sy + 27);
        ctx.stroke();

        // Hoodie drawstrings with red pom-poms!
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx - 42, 650);
        ctx.quadraticCurveTo(cx - 48, 725, cx - 38, 775);
        ctx.moveTo(cx + 42, 650);
        ctx.quadraticCurveTo(cx + 48, 725, cx + 38, 775);
        ctx.stroke();
        for (const px of [cx - 38, cx + 38]) {
          ctx.fillStyle = '#f43f5e';
          ctx.beginPath();
          ctx.arc(px, 780, 11, 0, PI2);
          ctx.fill();
        }
        break;
      }

      case 'pirate-coat': {
        // Swashbuckling navy & gold Pirate Captain Coat!
        const pirGrad = ctx.createLinearGradient(cx, 615, cx, 920);
        pirGrad.addColorStop(0, '#1e3a8a');
        pirGrad.addColorStop(1, '#172554');
        ctx.fillStyle = pirGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Red coat lining lapels + cream pirate shirt
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.moveTo(cx - 64, 615);
        ctx.lineTo(cx - 42, 920);
        ctx.lineTo(cx + 42, 920);
        ctx.lineTo(cx + 64, 615);
        ctx.closePath();
        ctx.fill();

        // Crimson & gold-trimmed wide pirate lapels
        ctx.fillStyle = '#b91c1c';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx - 64, 615);
        ctx.lineTo(cx - 125, 720);
        ctx.lineTo(cx - 95, 920);
        ctx.lineTo(cx - 42, 920);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx + 64, 615);
        ctx.lineTo(cx + 125, 720);
        ctx.lineTo(cx + 95, 920);
        ctx.lineTo(cx + 42, 920);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Diagonal leather pirate bandolier belt with brass buckle
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 34;
        ctx.beginPath();
        ctx.moveTo(225, 620);
        ctx.lineTo(685, 915);
        ctx.stroke();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(535, 795, 44, 34, 6);
        ctx.stroke();

        // Gold braided captain epaulets on shoulders!
        for (const [ex, dir] of [[248, -1], [652, 1]]) {
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.ellipse(ex, 668, 52, 20, dir * 0.25, 0, PI2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }

      case 'classic':
      default: {
        // Cozy Red Velvet Santa Coat
        const coatGrad = ctx.createLinearGradient(cx, 600, cx, 910);
        coatGrad.addColorStop(0, '#e02938');
        coatGrad.addColorStop(0.65, '#bd1826');
        coatGrad.addColorStop(1, '#8c101b');
        ctx.fillStyle = coatGrad;
        ctx.fillRect(150, 610, 600, 315);

        // Subtle shoulder shading & coat folds
        ctx.strokeStyle = 'rgba(110, 10, 20, 0.28)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(265, 695);
        ctx.quadraticCurveTo(285, 810, 275, 910);
        ctx.moveTo(635, 695);
        ctx.quadraticCurveTo(615, 810, 625, 910);
        ctx.stroke();

        // White center coat trim strip
        ctx.fillStyle = '#fff9f0';
        ctx.fillRect(cx - 24, 635, 48, 285);

        // Shiny Gold Coat Buttons
        for (const by of [710, 785, 858]) {
          ctx.fillStyle = '#d97706';
          ctx.beginPath();
          ctx.arc(cx, by + 3, 13, 0, PI2);
          ctx.fill();
          const bg = ctx.createRadialGradient(cx - 4, by - 4, 2, cx, by, 13);
          bg.addColorStop(0, '#fef08a');
          bg.addColorStop(0.6, '#f59e0b');
          bg.addColorStop(1, '#b45309');
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.arc(cx, by, 12, 0, PI2);
          ctx.fill();
        }
        break;
      }
    }

    // Subtle soft torso shading vignette along outer arms for 3D depth
    const edgeShade = ctx.createLinearGradient(155, 760, 745, 760);
    edgeShade.addColorStop(0, 'rgba(15, 23, 42, 0.20)');
    edgeShade.addColorStop(0.14, 'rgba(15, 23, 42, 0)');
    edgeShade.addColorStop(0.86, 'rgba(15, 23, 42, 0)');
    edgeShade.addColorStop(1, 'rgba(15, 23, 42, 0.20)');
    ctx.fillStyle = edgeShade;
    ctx.fillRect(150, 610, 600, 315);

    ctx.restore();
  }

  _drawOutfitCollar(ctx) {
    const { cx } = SANTA_GEO;
    const outfit = this.outfitId || 'classic';

    switch (outfit) {
      case 'pajamas': {
        // Notched white-piped pajama collar flaps
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 64, 608);
        ctx.lineTo(cx - 108, 654);
        ctx.lineTo(cx - 48, 688);
        ctx.lineTo(cx, 666);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + 64, 608);
        ctx.lineTo(cx + 108, 654);
        ctx.lineTo(cx + 48, 688);
        ctx.lineTo(cx, 666);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'plaid-pjs': {
        // Soft cream waffle-knit collar rim
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, 608, 72, 0.16 * Math.PI, 0.84 * Math.PI);
        ctx.stroke();
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 3;
        ctx.stroke();
        break;
      }

      case 'ugly-sweater': {
        // Chunky ribbed red sweater collar
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 26;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, 602, 74, 0.14 * Math.PI, 0.86 * Math.PI);
        ctx.stroke();
        ctx.strokeStyle = '#991b1b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, 602, 86, 0.14 * Math.PI, 0.86 * Math.PI);
        ctx.stroke();
        break;
      }

      case 'hawaiian': {
        // Relaxed open camp collar flaps
        ctx.fillStyle = '#06b6d4';
        ctx.strokeStyle = '#0e7490';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 60, 610);
        ctx.lineTo(cx - 114, 652);
        ctx.lineTo(cx - 56, 692);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + 60, 610);
        ctx.lineTo(cx + 114, 652);
        ctx.lineTo(cx + 56, 692);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'spacesuit': {
        // Metallic astronaut helmet neck ring!
        ctx.fillStyle = '#94a3b8';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(cx - 92, 610, 184, 34, 17);
        ctx.fill();
        ctx.stroke();
        // Specular highlight & bolts
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(cx - 72, 616, 144, 8);
        for (const bx of [cx - 74, cx - 36, cx + 36, cx + 74]) {
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.arc(bx, 628, 4.5, 0, PI2);
          ctx.fill();
        }
        break;
      }

      case 'hoodie': {
        // Bunched cozy cream fleece hood around Santa's neck!
        ctx.fillStyle = '#e0f2fe';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, 628, 108, 36, 0, 0, PI2);
        ctx.fill();
        ctx.stroke();
        break;
      }

      case 'pirate-coat': {
        // Ruffled white pirate cravat!
        ctx.fillStyle = '#fffbeb';
        ctx.strokeStyle = '#d6d3d1';
        ctx.lineWidth = 3;
        for (const [rx, ry, rr] of [[cx - 26, 646, 24], [cx + 26, 646, 24], [cx, 666, 28], [cx, 694, 22]]) {
          ctx.beginPath();
          ctx.arc(rx, ry, rr, 0, PI2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }

      case 'tuxedo':
      case 'disco-suit':
      case 'superhero':
      case 'elf-tunic':
        // Clean neckline (already framed by lapels/mantle/jagged collar)
        break;

      case 'classic':
      default: {
        // Fluffy White Fur Collar Trim
        ctx.fillStyle = '#fffbf4';
        ctx.strokeStyle = '#e5dcd0';
        ctx.lineWidth = 2.5;
        const puffs = [
          [345, 625, 34], [385, 638, 36], [428, 645, 36],
          [472, 645, 36], [515, 638, 36], [555, 625, 34],
        ];
        for (const [px, py, pr] of puffs) {
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, PI2);
          ctx.fill();
          ctx.stroke();
        }
        break;
      }
    }
  }

  _renderBodyAndHeadBaseDirect(ctx) {
    const { cx, headY, headRx, headRy, earLeftX, earRightX, earY } = SANTA_GEO;

    // 1. Outfit Torso & Shoulders
    this._drawOutfitBody(ctx);

    // 2. Neck
    const neckGrad = ctx.createLinearGradient(cx, 540, cx, 635);
    neckGrad.addColorStop(0, '#e49f83');
    neckGrad.addColorStop(1, '#f4b99d');
    ctx.fillStyle = neckGrad;
    ctx.beginPath();
    ctx.roundRect(cx - 52, 540, 104, 92, 34);
    ctx.fill();

    // 2b. Outfit Collar (sits neatly around base of neck)
    this._drawOutfitCollar(ctx);

    // 3. Warm Ears
    for (const [ex, dir] of [[earLeftX, -1], [earRightX, 1]]) {
      ctx.fillStyle = '#f8bfa4';
      ctx.strokeStyle = '#db9a7d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(ex, earY, 26, 35, dir * 0.14, 0, PI2);
      ctx.fill();
      ctx.stroke();

      // Inner ear curve
      ctx.strokeStyle = '#d98f72';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(ex - dir * 2, earY + 2, 13, dir > 0 ? -1.1 : Math.PI - 1.1, dir > 0 ? 1.1 : Math.PI + 1.1);
      ctx.stroke();
    }

    // 4. Head Base (warm storybook skin with subtle 3D shading)
    const headGrad = ctx.createRadialGradient(cx - 32, headY - 45, 25, cx, headY, headRy * 1.18);
    headGrad.addColorStop(0, '#ffdecb');
    headGrad.addColorStop(0.65, '#fbc7ad');
    headGrad.addColorStop(1, '#e8a488');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.ellipse(cx, headY, headRx, headRy, 0, 0, PI2);
    ctx.fill();

    // Cute dimpled chin highlight (visible when clean-shaven!)
    ctx.strokeStyle = 'rgba(205, 132, 105, 0.35)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, 546, 16, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();

    // Rosy glowing Santa cheeks
    for (const cheekX of [364, 536]) {
      const blush = ctx.createRadialGradient(cheekX, 452, 4, cheekX, 452, 38);
      blush.addColorStop(0, 'rgba(244, 96, 108, 0.45)');
      blush.addColorStop(1, 'rgba(244, 96, 108, 0)');
      ctx.fillStyle = blush;
      ctx.beginPath();
      ctx.arc(cheekX, 452, 38, 0, PI2);
      ctx.fill();
    }
  }

  // Draws eyes, eyebrows, mouth, and cherry nose (so nose & eyes sit cleanly with beard/mustache)
  drawFacialFeatures(ctx, offsetY, time) {
    const { eyeLeftX, eyeRightX, eyeY, noseX, noseY, mouthX, mouthY } = SANTA_GEO;
    ctx.save();
    ctx.translate(0, offsetY);

    // 1. Mouth (behind mustache, visible when laughing or shaved!)
    this._drawMouth(ctx, mouthX, mouthY, time);

    // 2. Twinkling Santa Eyes with pointer-tracking pupils & expressive per-eye shapes (wink, smirk, confused, amazed!)
    const eyes = [
      { ex: eyeLeftX, side: -1 },
      { ex: eyeRightX, side: 1 },
    ];
    for (const { ex, side } of eyes) {
      const dx = this.lookX - ex;
      const dy = this.lookY - (eyeY + offsetY);
      const dist = Math.hypot(dx, dy) || 1;
      const maxPull = 5.8;
      // In confused mood, eyes glance slightly askew for comedic charm!
      const px = this.mood === 'confused'
        ? (side < 0 ? 3.5 : 4.5)
        : (dx / dist) * Math.min(maxPull, dist * 0.036);
      const py = this.mood === 'confused'
        ? (side < 0 ? -3.5 : 2.0)
        : (dy / dist) * Math.min(maxPull, dist * 0.036);

      // Determine each eye's opening independently so Santa can wink, smirk-squint, or raise one curious eye!
      let eyeOpenH = Math.max(2, 19 * (1 - this.blinkAmount));
      if (this.mood === 'breezy') {
        eyeOpenH = 4;
      } else if (this.mood === 'wink' && side > 0) {
        eyeOpenH = 3.5; // cheerful right-eye wink!
      } else if (this.mood === 'surprised' || this.mood === 'amazed') {
        eyeOpenH = 23;
      } else if (this.mood === 'confused') {
        eyeOpenH = side < 0 ? 22 : 12.5; // one wide curious eye, one narrowed skeptical eye!
      } else if (this.mood === 'smirk') {
        eyeOpenH = side < 0 ? 14.5 : 17.5; // cool relaxed half-lidded smirk!
      } else if (this.mood === 'tickled') {
        eyeOpenH = 5; // happy giggling squint!
      }

      // Eye white
      if (eyeOpenH > 4.5) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(ex, eyeY, 17.5, eyeOpenH, 0, 0, Math.PI * 2);
        ctx.fill();

        // Clip iris inside eye opening
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(ex, eyeY, 17.5, eyeOpenH, 0, 0, Math.PI * 2);
        ctx.clip();

        // Warm twinkling blue iris
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.arc(ex + px, eyeY + py, 10.5, 0, Math.PI * 2);
        ctx.fill();

        // Pupil
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(ex + px, eyeY + py, this.mood === 'surprised' ? 4.8 : 5.8, 0, Math.PI * 2);
        ctx.fill();

        // Eye highlights (sparkling 4-point stars when amazed!)
        ctx.fillStyle = '#ffffff';
        if (this.mood === 'amazed') {
          ctx.save();
          ctx.translate(ex + px - 2, eyeY + py - 2);
          ctx.beginPath();
          ctx.moveTo(0, -6.5);
          ctx.quadraticCurveTo(0, 0, 6.5, 0);
          ctx.quadraticCurveTo(0, 0, 0, 6.5);
          ctx.quadraticCurveTo(0, 0, -6.5, 0);
          ctx.quadraticCurveTo(0, 0, 0, -6.5);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(ex + px - 3.8, eyeY + py - 3.8, 3.6, 0, Math.PI * 2);
          ctx.arc(ex + px + 3.5, eyeY + py + 3.2, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Cool upper-lid shadow for confident smirk!
        if (this.mood === 'smirk') {
          ctx.fillStyle = '#fbc7ad';
          ctx.fillRect(ex - 22, eyeY - eyeOpenH - 2, 44, side < 0 ? 7 : 4);
        }

        ctx.restore();
      }

      // Eyelid / happy squint / wink arch
      ctx.strokeStyle = '#8b4f3a';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (eyeOpenH <= 5.5) {
        // Playful smiling crescent wink / giggle squint!
        ctx.arc(ex, eyeY + 6, 16, Math.PI * 1.15, Math.PI * 1.85);
      } else {
        ctx.ellipse(ex, eyeY, 17.5, eyeOpenH, 0, Math.PI * 1.05, Math.PI * 1.95);
      }
      ctx.stroke();

      // Cute laugh lines under eyes
      ctx.strokeStyle = 'rgba(176, 106, 82, 0.35)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(ex, eyeY + 12, 15, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }

    // 3. Independently Expressive Fluffy Eyebrows (arch, cock, furrow!)
    for (const [bx, side] of [[eyeLeftX, -1], [eyeRightX, 1]]) {
      let lift = 0;
      let rot = side * -0.06;

      if (this.mood === 'surprised' || this.mood === 'amazed') {
        lift = -12;
        rot = side * 0.14;
      } else if (this.mood === 'confused') {
        // Classic Pixar confused brows: left brow way UP, right brow furrowed DOWN!
        lift = side < 0 ? -13 : 4;
        rot = side < 0 ? -0.18 : -0.24;
      } else if (this.mood === 'smirk') {
        // Confident raised right eyebrow, cool relaxed left brow!
        lift = side > 0 ? -10 : 2;
        rot = side > 0 ? 0.16 : 0.08;
      } else if (this.mood === 'wink') {
        lift = side < 0 ? -7 : 3;
        rot = side < 0 ? -0.1 : 0.12;
      } else if (this.mood === 'excited') {
        lift = -6;
        rot = side * 0.08;
      } else if (this.mood === 'tickled') {
        lift = -4 + Math.sin(time * 22) * 2;
        rot = side * 0.16;
      }

      ctx.save();
      ctx.translate(bx, 366 + lift);
      ctx.rotate(rot);
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Slightly curved expressive brow arch
      ctx.moveTo(-26, 2);
      ctx.quadraticCurveTo(0, -13, 26, 2);
      ctx.quadraticCurveTo(0, 8, -26, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  // Cherry nose rendered ABOVE the mustache via cached offscreen sprite (0 gradients per frame!)
  drawCherryNose(ctx, offsetY) {
    if (this._noseCache) {
      ctx.drawImage(
        this._noseCache,
        SANTA_GEO.noseX - NOSE_CACHE_OX,
        SANTA_GEO.noseY - NOSE_CACHE_OY + offsetY
      );
      this._cacheStats.noseBlits++;
      return;
    }
    ctx.save();
    if (offsetY !== 0) ctx.translate(0, offsetY);
    this._renderCherryNoseDirect(ctx);
    ctx.restore();
  }

  _renderCherryNoseDirect(ctx) {
    const { noseX, noseY } = SANTA_GEO;

    // Subtle nose shadow
    ctx.fillStyle = 'rgba(166, 78, 56, 0.22)';
    ctx.beginPath();
    ctx.ellipse(noseX, noseY + 7, 26, 17, 0, 0, PI2);
    ctx.fill();

    // Plump rosy cherry nose
    const noseGrad = ctx.createRadialGradient(noseX - 8, noseY - 7, 4, noseX, noseY, 30);
    noseGrad.addColorStop(0, '#ff9c9e');
    noseGrad.addColorStop(0.55, '#f26b6e');
    noseGrad.addColorStop(1, '#cf464b');
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.ellipse(noseX, noseY, 27, 20, 0, 0, PI2);
    ctx.fill();

    // Glossy nose shine
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(noseX - 9, noseY - 7, 8, 5, -0.35, 0, PI2);
    ctx.fill();
  }

  _drawMouth(ctx, mx, my, time) {
    ctx.save();
    ctx.translate(mx, my);

    if (this.mood === 'surprised') {
      // Cute "Ooh!" circle mouth
      ctx.fillStyle = '#8b1e2b';
      ctx.beginPath();
      ctx.ellipse(0, 5, 14, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f27885';
      ctx.beginPath();
      ctx.ellipse(0, 15, 8.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.mood === 'confused') {
      // Funny crooked squiggly "hmm?!" confused mouth!
      ctx.strokeStyle = '#8f2230';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-20, 8);
      ctx.bezierCurveTo(-8, 0, 4, 14, 21, 1);
      ctx.stroke();
    } else if (this.mood === 'smirk') {
      // Confident cheeky side-smirk curving high up on the right!
      ctx.fillStyle = '#991b2b';
      ctx.beginPath();
      ctx.moveTo(-18, 5);
      ctx.quadraticCurveTo(6, 4, 28, -8);
      ctx.quadraticCurveTo(22, 16, 2, 14);
      ctx.quadraticCurveTo(-12, 13, -18, 5);
      ctx.closePath();
      ctx.fill();
      // Cheeky white tooth glint on smirk corner
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(4, 3);
      ctx.quadraticCurveTo(16, 0, 24, -5);
      ctx.lineTo(20, 4);
      ctx.quadraticCurveTo(12, 7, 4, 3);
      ctx.closePath();
      ctx.fill();
    } else if (this.mood === 'wink') {
      // Playful beaming cheeky grin
      ctx.fillStyle = '#991b2b';
      ctx.beginPath();
      ctx.moveTo(-24, -1);
      ctx.quadraticCurveTo(0, 3, 27, -4);
      ctx.quadraticCurveTo(22, 22, 0, 22);
      ctx.quadraticCurveTo(-20, 20, -24, -1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-16, -1, 32, 6, 3);
      ctx.fill();
      ctx.fillStyle = '#f57e8a';
      ctx.beginPath();
      ctx.ellipse(2, 16, 11, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.mood === 'tickled') {
      // Wavy giggly grin
      const wiggle = Math.sin(time * 24) * 2.5;
      ctx.fillStyle = '#991b2b';
      ctx.beginPath();
      ctx.ellipse(0, 4 + wiggle * 0.4, 25, 14, 0, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-17, 3, 34, 5.5);
    } else if (this.mood === 'excited' || this.mood === 'breezy' || this.mood === 'amazed') {
      // Big joyful Ho-Ho-Ho laugh!
      ctx.fillStyle = '#8f1d2c';
      ctx.beginPath();
      ctx.moveTo(-30, -3);
      ctx.quadraticCurveTo(0, -9, 30, -3);
      ctx.quadraticCurveTo(26, 26, 0, 26);
      ctx.quadraticCurveTo(-26, 26, -30, -3);
      ctx.closePath();
      ctx.fill();

      // Tongue
      ctx.fillStyle = '#f47280';
      ctx.beginPath();
      ctx.ellipse(0, 18, 14, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Upper teeth
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-21, -3, 42, 8, 4);
      ctx.fill();
    } else {
      // Warm cheerful Santa smile
      ctx.fillStyle = '#9b2232';
      ctx.beginPath();
      ctx.moveTo(-24, -1);
      ctx.quadraticCurveTo(0, 3, 24, -1);
      ctx.quadraticCurveTo(18, 21, 0, 21);
      ctx.quadraticCurveTo(-18, 21, -24, -1);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f57e8a';
      ctx.beginPath();
      ctx.ellipse(0, 15, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  drawSpeechBubble(ctx) {
    if (this.speechTimer <= 0 || !this.speechText) return;
    const alpha = Math.min(1, this.speechTimer * 2.5);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '800 22px "Fredoka", "Avenir Next Rounded", "Nunito", ui-rounded, sans-serif';
    const textW = ctx.measureText(this.speechText).width;
    const padX = 20;
    const boxW = textW + padX * 2;
    const boxH = 48;
    const bx = 660 - boxW / 2;
    const by = 220;

    // Bubble tail
    ctx.fillStyle = '#fffdf8';
    ctx.strokeStyle = '#d92d3a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(bx, by, boxW, boxH, 24);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bx + 28, by + boxH - 2);
    ctx.lineTo(bx + 8, by + boxH + 18);
    ctx.lineTo(bx + 52, by + boxH - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cover seam
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(bx + 26, by + boxH - 6, 28, 8);

    ctx.fillStyle = '#a61b26';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.speechText, bx + boxW / 2, by + boxH / 2 + 1);
    ctx.restore();
  }
}
