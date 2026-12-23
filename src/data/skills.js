import { ATTACK_TIMING } from './actionMotion.js';
import kickUrl from '../../image/characters/xiaoqian-langzi-kick.png';
import guardUrl from '../../image/characters/xiaoqian-bear-shiver.png';
import atlas from '../../image/characters/skill-actions.json';

export const SKILL_ART = {
  attack: { key: 'xiaoqian-kick', url: kickUrl, ...atlas.assets[0] },
  guard: { key: 'xiaoqian-guard', url: guardUrl, ...atlas.assets[1] },
};
const guardCooldowns = { kaka: 3000, xiaoqian: 4000, laifu: 5000 };
export function guardCooldownFor(characterId) {
  return guardCooldowns[characterId] ?? guardCooldowns.laifu;
}

export const SKILLS = {
  attack: { ...ATTACK_TIMING, rangeMetres: 18 },
  guard: { durationMs: 3000, frameMs: 125 },
};
