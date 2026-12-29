// Storage adapters. Anything with getItem/setItem/removeItem works
// (localStorage, sessionStorage, or the in-memory adapter below for tests).

export function memoryStorage() {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => void map.set(key, String(value)),
    removeItem: (key) => void map.delete(key),
  };
}

export function defaultStorage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    // Access can throw in private modes or sandboxed frames.
  }
  return memoryStorage();
}
