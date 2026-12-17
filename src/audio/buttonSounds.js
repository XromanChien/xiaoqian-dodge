import tap from './ui/tap.wav';
import confirm from './ui/confirm.wav';
import start from './ui/start.wav';

export function preloadButtonSounds(scene) {
  for (const [kind, url] of Object.entries({ tap, confirm, start })) {
    scene.load.audio('ui-' + kind, url);
  }
}

export function playButtonSound(scene, kind = 'tap') {
  const key = 'ui-' + kind;
  if (scene.cache.audio.exists(key) && !scene.sound.mute) {
    scene.sound.play(key, { volume: 0.55 });
  }
}
