// Eight individually painted poses; the middle dance phrases alternate before recovery.
export const BEAR_ACTION_SEQUENCE = [
  [0, 180], [1, 180], [2, 220], [3, 180], [4, 220], [5, 240],
  [4, 180], [3, 200], [2, 220], [3, 180], [4, 220], [5, 240], [6, 260], [7, 280],
];
export function bearActionFrame(elapsed, duration = 3000) {
  const time = Math.max(0, Math.min(3000, elapsed / Math.max(1, duration) * 3000));
  let end = 0;
  for (const [frame, ms] of BEAR_ACTION_SEQUENCE) {
    end += ms;
    if (time < end) return frame;
  }
  return 7;
}
export function bearFrameRect(width, height, cols, rows, frame) {
  const col = frame % cols, row = Math.floor(frame / cols);
  const x = Math.round(col * width / cols), y = Math.round(row * height / rows);
  return [x, y, Math.round((col + 1) * width / cols) - x, Math.round((row + 1) * height / rows) - y];
}
