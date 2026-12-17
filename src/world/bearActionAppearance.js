import { getBearActionArt } from '../data/bearActionArt.js';
import { bearActionFrame } from '../data/bearActionFrames.js';

// A separate painted body preserves the original renderer's texture/frame caches.
// Action and original sprites are children of the same rig and are destroyed together.
export function attachBearAction(scene, rig, profile) {
  const art = getBearActionArt(scene, profile.character, profile.costumeId);
  rig.guardArtReady = !!art;
  const original = Object.fromEntries(['setPose', 'setRunFrame', 'setSkillPose'].map(name => [name, rig[name]]));
  let actionSprite = null;
  let hidden = null;
  let currentFrame = -1;
  const restore = () => {
    actionSprite?.setVisible(false);
    if (hidden) { for (const [child, visible] of hidden) child.setVisible(visible); hidden = null; }
  };
  for (const name of Object.keys(original)) {
    rig[name] = (...args) => { restore(); return original[name](...args); };
  }
  rig.setGuardProgress = (elapsed, duration) => {
    if (!art) {
      // Outfit-preserving fallback until this exact costume has its own painted action.
      original.setSkillPose('guard', 0);
      return;
    }
    if (!actionSprite) {
      actionSprite = scene.add.sprite(0, 0, art.key, String(art.startFrame ?? 0))
        .setScale(230 / art.referenceHeight).setFlipX(!!art.flipX);
      rig.add(actionSprite);
    }
    if (!hidden) {
      hidden = rig.list.filter(child => child !== actionSprite).map(child => [child, child.visible]);
      for (const [child] of hidden) child.setVisible(false);
    }
    const frame = bearActionFrame(elapsed, duration);
    if (frame !== currentFrame) {
      const [pivotX, pivotY] = art.pivots[frame];
      actionSprite.setFrame(String((art.startFrame ?? 0) + frame)).setOrigin(art.flipX ? 1 - pivotX : pivotX, pivotY);
      currentFrame = frame;
    }
    actionSprite.setVisible(true);
  };
  return rig;
}
