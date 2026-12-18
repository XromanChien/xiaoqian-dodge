import selection from '../../image/characters/laifu-selection.png';
import portrait from '../../image/characters/laifu-portrait.png';
import shop from '../../image/characters/laifu-shop.png';
import run from '../../image/characters/laifu-run.png';
import left from '../../image/characters/laifu-dodge-left.png';
import right from '../../image/characters/laifu-dodge-right.png';
import kick from '../../image/characters/laifu-kick.png';
import guard1 from '../../image/characters/laifu-invincible-1.png';
import guard2 from '../../image/characters/laifu-invincible-2.png';
import guard3 from '../../image/characters/laifu-invincible-3.png';

export const LAIFU_ART = {
  'laifu-selection': { url: selection },
  'laifu-portrait': { url: portrait },
  'laifu-shop': { url: shop },
  'laifu-run': { url: run, frames: 4 },
  'laifu-left': { url: left, frames: 8 },
  'laifu-right': { url: right, frames: 8 },
  'laifu-kick': { url: kick, frames: 30 },
  'laifu-guard-1': { url: guard1, frames: 30 },
  'laifu-guard-2': { url: guard2, frames: 30 },
  'laifu-guard-3': { url: guard3, frames: 30 },
};

export function registerLaifuFrames(scene) {
  for (const [key, art] of Object.entries(LAIFU_ART)) {
    if (!art.frames) continue;
    const texture = scene.textures.get(key);
    for (let i = 0; i < art.frames; i++) {
      texture.add(String(i), 0, (i % 4) * 256, Math.floor(i / 4) * 320, 256, 320);
    }
  }
}
