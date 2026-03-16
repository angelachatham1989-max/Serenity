export const COIN_STORAGE_KEY = 'serenity_calm_coins';

export const getCoins = (): number => {
  const stored = localStorage.getItem(COIN_STORAGE_KEY);
  return stored ? parseInt(stored, 10) : 150; // Default starting coins
};

export const addCoins = (amount: number): number => {
  const current = getCoins();
  const next = current + amount;
  localStorage.setItem(COIN_STORAGE_KEY, next.toString());
  // Dispatch a custom event so other components can listen for changes
  window.dispatchEvent(new CustomEvent('coinsUpdated', { detail: next }));
  return next;
};

export const subtractCoins = (amount: number): boolean => {
  const current = getCoins();
  if (current < amount) return false;
  const next = current - amount;
  localStorage.setItem(COIN_STORAGE_KEY, next.toString());
  window.dispatchEvent(new CustomEvent('coinsUpdated', { detail: next }));
  return true;
};
