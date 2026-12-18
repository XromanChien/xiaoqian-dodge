const frameAt = (elapsed, duration, frames) => Math.min(frames - 1, Math.floor(elapsed * frames / duration));

export function createLaifuAppearance(scene) {
  const rig = scene.add.container(0, 60);
  // Approved atlases already use the 183 cm scale, with the same planted foot pivot.
  const sprite = scene.add.sprite(0, 0, 'laifu-run', '0').setOrigin(128 / 256, 310 / 320);
  rig.add(sprite);
  const show = (key, frame) => {
    const name = String(frame);
    if (sprite.texture.key !== key || sprite.frame.name !== name) sprite.setTexture(key, name);
  };
  rig.setRunFrame = frame => show('laifu-run', frame);
  rig.setPose = pose => show(pose === 'left' || pose === 'right' ? 'laifu-' + pose : 'laifu-run', 0);
  rig.setDodgeProgress = (direction, elapsed) => show(direction < 0 ? 'laifu-left' : 'laifu-right', frameAt(elapsed, 280, 8));
  rig.setAttackProgress = (elapsed, duration) => show('laifu-kick', frameAt(elapsed, duration, 30));
  rig.setGuardProgress = (elapsed, duration) => {
    const frame = frameAt(elapsed, duration, 90);
    show('laifu-guard-' + (Math.floor(frame / 30) + 1), frame % 30);
  };
  rig.guardArtReady = true;
  return rig;
}
