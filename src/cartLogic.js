// Pure immutable cart operations, shared by the Redux slice and unit tests.
export function addPlant(items, plant) {
  const found = items.find(item => item.id === plant.id);
  return found ? items.map(item => item.id === plant.id ? {...item, quantity: item.quantity + 1} : item)
    : [...items, { ...plant, quantity: 1 }];
}
export function removePlant(items, id) {
  return items.filter(item => item.id !== id);
}
export function changeQuantity(items, id, quantity) {
  if (!Number.isInteger(quantity)) return items;
  if (quantity <= 0) return removePlant(items, id);
  return items.map(item => item.id === id ? {...item, quantity} : item);
}
export const countItems = items => items.reduce((sum, item) => sum + item.quantity, 0);
export const itemTotal = item => item.price * item.quantity;
export const totalCents = items => items.reduce((sum, item) => sum + itemTotal(item), 0);
export const money = cents => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD'}).format(cents / 100);
