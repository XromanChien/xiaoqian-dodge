// Reference: RxE0wJG2Z5k, first 30 seconds. Presentation only: no lane/collision changes.
export const ATTACK_TIMING = Object.freeze({ durationMs: 1000, impactMs: 420 });
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
// Time, lean (degrees), vertical lift, weight shift. Uniform scale preserves anatomy.
const kick = [
  [0, 0, 0, 0], [180, -5, 2, -3], [340, -8, 8, -4],
  [420, 5, 11, 3], [570, 3, 6, 2], [740, -2, 1, -1], [1000, 0, 0, 0],
];
function interpolate(keys, time) {
  let i = 0;
  while (i < keys.length - 2 && time > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1], t = smooth((time - a[0]) / (b[0] - a[0]));
  return { angle: a[1] + (b[1] - a[1]) * t, lift: a[2] + (b[2] - a[2]) * t,
    shift: a[3] + (b[3] - a[3]) * t };
}
export function attackMotion(elapsed) {
  const time = Math.max(0, Math.min(ATTACK_TIMING.durationMs, elapsed));
  return { ...interpolate(kick, time), frame: time < 180 ? 0 : time < 420 ? 1 : time < 600 ? 2 : 3 };
}
export function guardMotion(elapsed, duration = 3000) {
  const time = Math.max(0, Math.min(duration, elapsed));
  const envelope = smooth(time / 240) * smooth((duration - time) / 300);
  const beat = (time - 240) / 480;
  const sway = Math.sin(beat * Math.PI * 2);
  const frame = time < 240 || time >= duration - 300 ? 0 : [1, 2, 3, 2][Math.floor((time - 240) / 120) % 4];
  return { frame, angle: sway * 5 * envelope, shift: sway * 5 * envelope,
    lift: Math.abs(Math.sin(beat * Math.PI * 2)) * 5 * envelope };
}
export function dodgeMotion(elapsed, direction) {
  const time = Math.max(0, Math.min(280, elapsed));
  const pose = interpolate([[0,0,0,0],[65,7,-3,0],[145,5,3,0],[210,-2,1,0],[280,0,0,0]],time);
  return { ...pose, angle: pose.angle * direction, dodging: time < 210 };
}
// Nine-cell painted costumes: use their own leg/guard poses, never another outfit's body.
export const COMPACT_SKILL_FRAMES = Object.freeze({ attack: [1, 4, 7, 3], guard: [8, 5, 8, 6] });
