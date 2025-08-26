const KEYS = { movie: 'movie', slot: 'slot', seats: 'seats' };

export const saveMovie = (v) => localStorage.setItem(KEYS.movie, v);
export const getMovie  = () => localStorage.getItem(KEYS.movie) || '';

export const saveSlot = (v) => localStorage.setItem(KEYS.slot, v);
export const getSlot  = () => localStorage.getItem(KEYS.slot) || '';

export const saveSeats = (obj) => localStorage.setItem(KEYS.seats, JSON.stringify(obj));
export const getSeats  = () => {
  try { const raw = localStorage.getItem(KEYS.seats); return raw ? JSON.parse(raw) : {}; }
  catch { return {}; }
};

export const clearAll = () => { Object.values(KEYS).forEach(k => localStorage.removeItem(k)); };
