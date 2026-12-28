export const MENU = [
  { id: 'kenya-aa', name: 'Kenya AA', priceCents: 1250 },
  { id: 'colombia-huila', name: 'Colombia Huila', priceCents: 1100 },
  { id: 'ethiopia-yirgacheffe', name: 'Ethiopia Yirgacheffe', priceCents: 1400 }
];

export function totalCents(cart) {
  return cart.reduce((sum, id) => sum + MENU.find((item) => item.id === id).priceCents, 0);
}

export function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function hasFreeDelivery(cents) {
  return cents >= 2500;
}
