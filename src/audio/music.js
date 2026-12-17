import menuUrl from './music/menu.wav';
import raceUrl from './music/race.wav';

const MENU_VOLUME = 0.24;
const RACE_VOLUME = 0.16;
const SPEECH_VOLUME = 0.035;

export function preloadMusic(scene) {
  scene.load.audio('music-menu', menuUrl);
  scene.load.audio('music-race', raceUrl);
}

export function installMusic(game) {
  let current;
  let currentKey;

  const stop = () => {
    current?.destroy();
    current = undefined;
    currentKey = undefined;
  };

  game.events.on('poststep', () => {
    if (game.sound.locked || !game.cache.audio.exists('music-menu')) return;

    const race = game.scene.getScene('GameScene');
    const active = game.scene.isActive('GameScene');
    const paused = game.scene.isPaused('GameScene');
    const key = active || paused ? 'music-race' : 'music-menu';

    if (key !== currentKey) {
      stop();
      if (!game.cache.audio.exists(key)) return;
      current = game.sound.add(key, { loop: true, volume: 0 });
      currentKey = key;
    }

    if (paused) {
      if (current.isPlaying) current.pause();
      return;
    }

    const volume = active
      ? (race.actionVoice?.current?.isPlaying ? SPEECH_VOLUME : RACE_VOLUME)
      : MENU_VOLUME;
    // Keep the audio within a common playback-rate range on mobile browsers.
    const stage = race.stageManager;
    const slowdown = race.slowdownMs > 0 ? 0.5 : 1;
    const speed = stage?.currentStage?.baseSpeed * stage?.speedMultiplier * slowdown;
    const rate = active && Number.isFinite(speed)
      ? Math.min(4, speed / stage.stages[0].baseSpeed)
      : 1;

    if (current.volume !== volume) current.setVolume(volume);
    if (current.rate !== rate) current.setRate(rate);
    if (current.isPaused) current.resume();
    else if (!current.isPlaying) current.play();
  });
}
