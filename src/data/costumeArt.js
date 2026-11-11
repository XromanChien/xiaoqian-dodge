import { COSTUMES } from './costumes.js';
// Offline measured lowest alpha >= 128 pixel per frame; keeps all soles on the existing footpoint.
const FOOT_PIVOTS = {
  "xiaoqian": {
    "mint": [
      0.98325359,
      0.98564593,
      0.98564593,
      0.98325359,
      0.98086124,
      0.97129187,
      0.97129187,
      0.96889952,
      0.97129187
    ],
    "rose": [
      0.98325359,
      0.98086124,
      0.98564593,
      0.9784689,
      0.9784689,
      0.96172249,
      0.95933014,
      0.96172249,
      0.95933014
    ],
    "street": [
      0.99043062,
      0.99043062,
      0.99043062,
      0.99043062,
      0.98086124,
      0.96411483,
      0.97129187,
      0.98086124,
      0.9784689
    ],
    "magic": [
      0.99043062,
      0.99282297,
      0.99282297,
      0.98564593,
      0.98325359,
      0.98086124,
      0.96889952,
      0.95933014,
      0.96172249
    ],
    "sunshine": [
      0.98086124,
      0.9784689,
      0.9784689,
      0.97607656,
      0.97607656,
      0.97607656,
      0.97129187,
      0.97129187,
      0.97129187
    ],
    "winter": [
      0.99760766,
      1,
      1,
      0.98803828,
      0.99282297,
      0.9784689,
      0.97368421,
      0.96889952,
      0.97368421
    ],
    "bunny": [
      0.97368421,
      0.98564593,
      0.98564593,
      0.9784689,
      0.98325359,
      0.97368421,
      0.97368421,
      0.97607656,
      0.97368421
    ],
    "teapot": [
      0.98564593,
      0.99043062,
      0.99043062,
      0.9784689,
      0.9784689,
      0.96172249,
      0.96172249,
      0.95933014,
      0.96889952
    ]
  },
  "kaka": {
    "mint": [
      0.99282297,
      0.99282297,
      0.99282297,
      0.98564593,
      0.96889952,
      0.98803828,
      0.98564593,
      0.98564593,
      0.98803828
    ],
    "rose": [
      0.99282297,
      0.99521531,
      0.99760766,
      0.99521531,
      0.98086124,
      0.99760766,
      1,
      0.99760766,
      0.99521531
    ],
    "street": [
      0.9784689,
      0.98086124,
      0.98086124,
      0.9569378,
      0.95454545,
      0.9569378,
      0.96650718,
      0.96650718,
      0.96650718
    ],
    "magic": [
      0.98564593,
      0.98803828,
      0.99282297,
      0.98803828,
      0.96650718,
      0.98325359,
      0.9784689,
      0.98564593,
      0.98564593
    ],
    "sunshine": [
      0.98325359,
      0.98803828,
      0.98803828,
      0.98564593,
      1,
      0.98564593,
      0.9784689,
      0.98325359,
      0.98564593
    ],
    "winter": [
      0.98803828,
      0.99282297,
      0.99282297,
      0.98325359,
      0.97129187,
      0.98803828,
      0.99043062,
      0.99282297,
      0.99043062
    ],
    "bunny": [
      0.9784689,
      0.98325359,
      0.98564593,
      0.9784689,
      0.97607656,
      0.9784689,
      0.9784689,
      0.9784689,
      0.98086124
    ],
    "teapot": [
      0.98564593,
      0.98564593,
      0.98564593,
      0.98086124,
      0.9784689,
      0.9784689,
      0.98803828,
      0.98803828,
      0.98803828
    ]
  }
};
const files = import.meta.glob('../../image/costumes/*.png', { eager: true, query: '?url', import: 'default' });
export const COSTUME_ART = Object.fromEntries(['xiaoqian', 'kaka'].map(character => [character,
  Object.fromEntries(COSTUMES.filter(c => c.id !== 'default').map(c => [c.id, {
    key: `costume-${character}-${c.id}`,
    pivots: FOOT_PIVOTS[character][c.id],
    url: files[`../../image/costumes/${character}-${c.id}.png`],
  }]))]));
export function getCostumeArt(character, costumeId) {
  return COSTUME_ART[character]?.[costumeId] ?? null;
}
export function hasCostumeArt(scene, character, costumeId) {
  const art = getCostumeArt(character, costumeId);
  return !!art?.url && scene.textures.exists(art.key) && scene.textures.get(art.key).has('8');
}
export function registerCostumeFrames(texture) {
  const { width, height } = texture.getSourceImage();
  for (let i = 0; i < 9; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const x = Math.round(col * width / 3), y = Math.round(row * height / 3);
    if (!texture.has(String(i))) texture.add(String(i), 0, x, y,
      Math.round((col + 1) * width / 3) - x, Math.round((row + 1) * height / 3) - y);
  }
}

