// SettingsStore: the only data the site keeps, and only in the visitor's own browser
// (FR-02, FR-11, FR-14). Keys: localStorage "lang" and "music", sessionStorage "music-pos".
// Every call is wrapped in try/catch: storage can be disabled (private mode, strict settings).

const LANG_KEY = 'lang';
const MUSIC_KEY = 'music';
const POSITION_KEY = 'music-pos';

const DEFAULT_MUSIC = Object.freeze({ playing: false, volume: 40, muted: false });

function read(storage, key) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function write(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch {
    // Storage is unavailable: the site still works, it just forgets the setting.
  }
}

function local() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function session() {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export const SettingsStore = {
  getLang() {
    const store = local();
    return store ? read(store, LANG_KEY) : null;
  },

  setLang(code) {
    const store = local();
    if (store) write(store, LANG_KEY, code);
  },

  getMusic() {
    const store = local();
    const raw = store ? read(store, MUSIC_KEY) : null;
    if (!raw) return { ...DEFAULT_MUSIC };
    try {
      const data = JSON.parse(raw);
      const volume = Number(data.volume);
      return {
        playing: data.playing === true,
        volume: Number.isFinite(volume) ? Math.min(100, Math.max(0, Math.round(volume))) : DEFAULT_MUSIC.volume,
        muted: data.muted === true,
      };
    } catch {
      return { ...DEFAULT_MUSIC };
    }
  },

  setMusic(state) {
    const store = local();
    if (!store) return;
    const clean = {
      playing: state.playing === true,
      volume: Math.min(100, Math.max(0, Math.round(Number(state.volume) || 0))),
      muted: state.muted === true,
    };
    write(store, MUSIC_KEY, JSON.stringify(clean));
  },

  // Playback position is kept only for the current visit (sessionStorage).
  getPosition() {
    const store = session();
    const value = store ? Number(read(store, POSITION_KEY)) : 0;
    return Number.isFinite(value) && value > 0 ? value : 0;
  },

  setPosition(seconds) {
    const store = session();
    if (store) write(store, POSITION_KEY, String(Math.max(0, seconds)));
  },
};
