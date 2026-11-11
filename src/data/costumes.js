import { EQUIPMENT_SLOTS, ITEM_BY_ID } from './shopItems.js';

// Sets reuse existing item IDs and prices; already-owned components are never charged twice.
const definitions = [
  ['default', '預設造型', []],
  ['street', '街頭跑者套裝', ['street-cap', 'street-outfit', 'black-sneakers', 'shoulder-bag']],
  ['magic', '魔術師套裝', ['magic-hat', 'magic-outfit', 'microphone']],
  ['sunshine', '陽光笑臉套裝', ['yellow-bucket', 'smile-hoodie', 'cube-charm']],
  ['winter', '晴空暖冬套裝', ['blue-beanie', 'blue-outfit', 'red-scarf']],
  ['mint', '薄荷晴空套裝', ['mint-cap', 'blue-outfit']],
  ['rose', '粉紅兔耳套裝', ['bunny-band-pink', 'rose-outfit']],
  ['bunny', '紅兔耳套裝', ['bunny-band-red']],
  ['teapot', '茶壺安全帽套裝', ['teapot-helmet']],
];
export const COSTUMES = definitions.map(([id, name, components]) => ({
  id, name, components,
  price: components.reduce((sum, itemId) => sum + ITEM_BY_ID[itemId].price, 0),
  equipment: Object.fromEntries(EQUIPMENT_SLOTS.map(slot => [slot.id,
    components.find(itemId => ITEM_BY_ID[itemId].slot === slot.id) ?? null])),
}));
export const COSTUME_BY_ID = Object.fromEntries(COSTUMES.map(costume => [costume.id, costume]));
export function getCostume(id) {
  return Object.hasOwn(COSTUME_BY_ID, id) ? COSTUME_BY_ID[id] : null;
}
export function getCostumePrice(profile, id) {
  const costume = getCostume(id);
  if (!costume) return null;
  const owned = new Set(profile?.ownedItems ?? []);
  return costume.components.reduce((sum, itemId) => sum + (owned.has(itemId) ? 0 : ITEM_BY_ID[itemId].price), 0);
}
export function ownsCostume(profile, id) {
  const costume = getCostume(id);
  return !!costume && costume.components.every(itemId => profile?.ownedItems?.includes(itemId));
}
export function getCostumeForEquipment(equipment) {
  return COSTUMES.find(costume => EQUIPMENT_SLOTS.every(slot =>
    (equipment?.[slot.id] ?? null) === costume.equipment[slot.id]))?.id ?? null;
}
