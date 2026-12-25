// Persistent Selfie Gallery backed by IndexedDB (with automatic in-memory fallback)

const DB_NAME = 'santa-salon-gallery';
const DB_VERSION = 1;
const STORE_NAME = 'selfies';
const MAX_ITEMS = 24;

export class SelfieGallery {
  constructor() {
    this.items = []; // newest first: [{ id, createdAt, blob, url }]
    this._dbPromise = null;
  }

  _openDB() {
    if (this._dbPromise) return this._dbPromise;
    if (typeof indexedDB === 'undefined') {
      return Promise.resolve(null);
    }
    this._dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return this._dbPromise;
  }

  async load() {
    const db = await this._openDB();
    if (!db) return this.items;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          rows.sort((a, b) => b.createdAt - a.createdAt);
          this.items = rows.slice(0, MAX_ITEMS).map((r) => ({
            id: r.id,
            createdAt: r.createdAt,
            blob: r.blob,
            url: URL.createObjectURL(r.blob),
          }));
          resolve(this.items);
        };
        req.onerror = () => resolve(this.items);
      } catch {
        resolve(this.items);
      }
    });
  }

  async add(blob, fallbackDataUrl = '') {
    const now = Date.now();
    const id = `selfie-${now}-${Math.random().toString(36).slice(2, 7)}`;
    const url = blob ? URL.createObjectURL(blob) : fallbackDataUrl;
    const entry = { id, createdAt: now, blob, url };

    this.items.unshift(entry);

    // Trim oldest entries beyond MAX_ITEMS
    const removed = [];
    while (this.items.length > MAX_ITEMS) {
      const old = this.items.pop();
      if (old.url && old.url.startsWith('blob:')) URL.revokeObjectURL(old.url);
      removed.push(old.id);
    }

    const db = await this._openDB();
    if (db && blob) {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put({ id, createdAt: now, blob });
        for (const oldId of removed) {
          store.delete(oldId);
        }
      } catch {
        // Ignore storage quota errors gracefully
      }
    }
    return entry;
  }

  async remove(id) {
    const idx = this.items.findIndex((it) => it.id === id);
    if (idx === -1) return false;
    const [item] = this.items.splice(idx, 1);
    if (item.url && item.url.startsWith('blob:')) URL.revokeObjectURL(item.url);

    const db = await this._openDB();
    if (db) {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
      } catch {
        // Ignore
      }
    }
    return true;
  }
}
