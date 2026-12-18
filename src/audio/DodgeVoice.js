import dodgeUrl from './clips/processed/dodge.wav';
import attackUrl from './clips/processed/attack.wav';
import guardUrl from './clips/processed/guard.wav';

import kakaDodgeUrl from './clips/kaka/dodge.wav';
import kakaAttackUrl from './clips/kaka/attack.wav';
import kakaGuardUrl from './clips/kaka/guard.wav';

import laifuDodgeUrl from './clips/laifu/dodge.wav';
import laifuAttackUrl from './clips/laifu/attack.wav';
import laifuGuardUrl from './clips/laifu/guard.wav';

export const ACTION_VOICES = {
  dodge: { key: 'xiaoqian-dodge-voice', url: dodgeUrl },
  attack: { key: 'xiaoqian-attack-voice', url: attackUrl },
  guard: { key: 'xiaoqian-guard-voice', url: guardUrl },
};

export const CHARACTER_ACTION_VOICES = {
  xiaoqian: ACTION_VOICES,
  laifu: {
    dodge: { key: 'laifu-dodge-voice', url: laifuDodgeUrl },
    attack: { key: 'laifu-attack-voice', url: laifuAttackUrl },
    guard: { key: 'laifu-guard-voice', url: laifuGuardUrl },
  },
  kaka: {
    dodge: { key: 'kaka-dodge-voice', url: kakaDodgeUrl },
    attack: { key: 'kaka-attack-voice', url: kakaAttackUrl },
    guard: { key: 'kaka-guard-voice', url: kakaGuardUrl },
  },
};

// One voice channel: successful skills take priority; repeated dodges never stack.
export default class DodgeVoice {
  constructor(scene, character = 'xiaoqian') {
    this.voices = CHARACTER_ACTION_VOICES[character] ?? ACTION_VOICES;
    this.scene = scene;
    this.sounds = new Map();
    this.current = null;
    this.lastDodge = -Infinity;
    this.onPause = () => this.stop();
    scene.events.on('pause', this.onPause);
  }

  play(kind = 'dodge') {
    const clip = this.voices[kind];
    if (!this.scene || !clip || !this.scene.cache.audio.exists(clip.key)
      || this.scene.sound.locked || this.scene.sound.mute) return false;
    if (kind === 'dodge' && (this.current?.isPlaying
      || this.scene.time.now - this.lastDodge < 650)) return false;
    if (kind === 'dodge') this.lastDodge = this.scene.time.now;
    this.stop();
    if (!this.sounds.has(kind)) this.sounds.set(kind, this.scene.sound.add(clip.key, { volume: 0.85 }));
    this.current = this.sounds.get(kind);
    return this.current.play();
  }

  stop() {
    this.current?.stop();
    this.current = null;
  }

  destroy() {
    this.stop();
    this.scene?.events.off('pause', this.onPause);
    for (const sound of this.sounds.values()) sound.destroy();
    this.sounds.clear();
    this.scene = null;
  }
}
