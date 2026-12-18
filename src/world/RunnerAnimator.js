import { RUN_CYCLE } from '../data/runnerArt.js';
import { SKILLS } from '../data/skills.js';
import { attackMotion, dodgeMotion } from '../data/actionMotion.js';

// Responds to successful lane changes; never changes lane position or collision size.
export default class RunnerAnimator {
  constructor(scene, appearance) {
    this.scene = scene;
    this.appearance = appearance;
    this.elapsed = 1000;
    this.stride = 0;
    this.direction = 0;
    this.onDodge = direction => {
      if (scene.skills?.active) return;
      this.direction = direction;
      this.elapsed = 0;
      appearance.setPose(direction < 0 ? 'left' : 'right');
      scene.actionVoice.play('dodge');
    };
    scene.events.on('runner-dodge', this.onDodge);
  }

  update(delta, speedMultiplier = 1) {
    const skill = this.scene.skills?.active;
    if (skill) {
      if (skill.kind === 'guard') {
        this.elapsed = 1000;
        this.appearance.setGuardProgress(skill.elapsed, SKILLS.guard.durationMs);
        this.appearance.setPosition(0, 60).setScale(1);
        this.appearance.angle = 0;
        return;
      }
      if (this.appearance.setAttackProgress) {
        this.elapsed = 1000;
        this.appearance.setAttackProgress(skill.elapsed, SKILLS.attack.durationMs);
        this.appearance.setPosition(0, 60).setScale(1);
        this.appearance.angle = 0;
        return;
      }
      const motion = attackMotion(skill.elapsed);
      this.elapsed = 1000;
      this.appearance.setSkillPose(skill.kind, motion.frame);
      this.appearance.setPosition(motion.shift, 60 - motion.lift);
      this.appearance.setScale(1);
      this.appearance.angle = motion.angle;
      return;
    }
    this.stride += Math.max(0, delta * speedMultiplier);
    const runFrame = Math.floor(this.stride / RUN_CYCLE.frameMs) % RUN_CYCLE.frames.length;
    this.elapsed += delta;
    if (this.elapsed < 280 && this.appearance.setDodgeProgress) {
      this.appearance.setDodgeProgress(this.direction, this.elapsed);
      this.appearance.setPosition(0, 60).setScale(1);
      this.appearance.angle = 0;
    } else if (this.elapsed < 280) {
      const motion = dodgeMotion(this.elapsed, this.direction);
      this.appearance.setPosition(0, 60 - motion.lift);
      this.appearance.angle = motion.angle;
      this.appearance.setScale(1);
      if (motion.dodging) this.appearance.setPose(this.direction < 0 ? 'left' : 'right');
      else this.appearance.setRunFrame(runFrame);
    } else {
      this.appearance.setRunFrame(runFrame);
      this.appearance.x = 0;
      this.appearance.y = 60 - Math.abs(Math.sin(this.stride / RUN_CYCLE.frameMs * Math.PI / 2)) * 2;
      this.appearance.angle = Math.sin(this.stride / RUN_CYCLE.frameMs * Math.PI / 2) * 0.6;
      this.appearance.setScale(1);
    }
  }

  destroy() {
    this.scene.events.off('runner-dodge', this.onDodge);
  }
}
