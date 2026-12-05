// SettingsStore: the only data the site keeps, and only in the visitor's own browser
// (FR-02, FR-14). Key: localStorage "lang". (Music is now Spotify's own player, report D2.)
// Every call is wrapped in try/catch: storage can be disabled (private mode, strict settings).

const LANG_KEY = 'lang';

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

export const SettingsStore = {
  getLang() {
    const store = local();
    return store ? read(store, LANG_KEY) : null;
  },

  setLang(code) {
    const store = local();
    if (store) write(store, LANG_KEY, code);
  },
};
