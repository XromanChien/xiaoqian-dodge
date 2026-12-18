import { createLaifuAppearance } from './laifuAppearance.js';
import { attachBearAction } from './bearActionAppearance.js';
import { createCostumeAppearance } from './costumeAppearance.js';
import { createKakaAppearance } from './kakaAppearance.js';
import { SKILL_ART } from '../data/skills.js';
import EquipmentRenderer from './EquipmentRenderer.js';
import { loadProfile } from '../storage/profileStorage.js';
import { RUNNER_ART, RUN_CYCLE } from '../data/runnerArt.js';

// Presentation only. The parent container and its collision footpoint stay unchanged.
export function createCharacterAppearance(scene, profile = loadProfile()) {
  if (profile.character === 'laifu') return createLaifuAppearance(scene);
  if (profile.costumeId && profile.costumeId !== 'default') return createCostumeAppearance(scene, profile);
  // Legacy custom combinations are preserved in storage, but never approximated with color blocks.
  profile = { ...profile, equipped: {} };
  if (profile.character === 'kaka') return createKakaAppearance(scene, profile);
  const rig = scene.add.container(0, 60);
  const sprite = scene.add.sprite(0, 0, RUNNER_ART.key, 'run').setOrigin(0.5, 890 / 1024).setScale(0.28);
  rig.add(sprite);
  const equipment = new EquipmentRenderer(scene, rig, sprite, profile);
  let currentPose = null;
  rig.setPose = name => {
    if (name === currentPose) return;
    currentPose = name;
    sprite.setTexture(RUNNER_ART.key, name).setFlipX(false).setOrigin(0.5, 890 / 1024).setScale(0.28);
    equipment.draw(name);
  };
  rig.setRunFrame = index => {
    const pose = 'run:' + index;
    if (currentPose === pose) return;
    currentPose = pose;
    sprite.setTexture(RUN_CYCLE.key, String(index)).setFlipX(RUN_CYCLE.flipX)
      .setOrigin(...RUN_CYCLE.origin).setScale(RUN_CYCLE.scale);
    equipment.draw(pose);
  };
  rig.setSkillPose = (kind, index) => {
    const pose = kind + ':' + index;
    if (currentPose === pose) return;
    currentPose = pose;
    const art = SKILL_ART[kind], frame = art.frames[index];
    sprite.setTexture(art.key, String(index)).setFlipX(art.flipX)
      .setOrigin(frame.pivot[0] / frame.rect[2], frame.pivot[1] / frame.rect[3]).setScale(kind === 'guard' ? 0.30 : 0.32);
    equipment.draw(pose);
  };
  rig.setPose('run');
  return attachBearAction(scene, rig, profile);
}

