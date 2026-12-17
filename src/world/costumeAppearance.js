import { attachBearAction } from './bearActionAppearance.js';
import { COMPACT_SKILL_FRAMES } from '../data/actionMotion.js';
import { getCostumeArt, hasCostumeArt } from '../data/costumeArt.js';

// Entire painted bodies, with clothing already following each pose. No geometric equipment overlay.
export function createCostumeAppearance(scene, profile) {
  const rig = scene.add.container(0, 60);
  rig.artReady = hasCostumeArt(scene, profile.character, profile.costumeId);
  if (!rig.artReady) {
    rig.setPose = rig.setRunFrame = rig.setSkillPose = () => {};
    return rig;
  }
  const art = getCostumeArt(profile.character, profile.costumeId);
  const sprite = scene.add.sprite(0, 0, art.key, '1').setOrigin(.5, art.pivots[1]);
  sprite.setScale(230 / sprite.height);
  rig.add(sprite);
  let current = 1;
  const set = frame => { if (current !== frame) { current = frame; sprite.setFrame(String(frame)).setOrigin(.5, art.pivots[frame]); } };
  rig.setPose = name => set(name === 'left' ? 5 : name === 'right' ? 6 : 1);
  rig.setRunFrame = index => set(1 + index % 4);
  rig.setSkillPose = (kind, index) => set(COMPACT_SKILL_FRAMES[kind]?.[index] ?? 1);
  return attachBearAction(scene, rig, profile);
}

