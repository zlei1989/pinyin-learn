/**
 * 团花：把纸对折再剪、展开后得到的对称窗花。
 *
 * 整朵花是一条 evenodd 复合路径——外轮廓加上所有镂空，
 * 所以镂空处是真正透明的，放在什么底色上都像剪出来的。
 */

const CENTER = 50;
const rad = (deg) => (deg * Math.PI) / 180;
const round = (v) => Math.round(v * 100) / 100;
const at = (r, deg) => [CENTER + r * Math.cos(rad(deg)), CENTER + r * Math.sin(rad(deg))];
const xy = ([x, y]) => `${round(x)} ${round(y)}`;

/** 柳叶形镂空：沿 angle 方向从 r1 到 r2，最宽处 half。 */
function petal(r1, r2, half, angle) {
  const a = at(r1, angle);
  const b = at(r2, angle);
  const mid = at((r1 + r2) / 2, angle);
  const nx = -Math.sin(rad(angle));
  const ny = Math.cos(rad(angle));
  // 二次曲线在弦中点处的偏移是控制点偏移的一半，所以控制点要乘 2。
  const c1 = [mid[0] + nx * half * 2, mid[1] + ny * half * 2];
  const c2 = [mid[0] - nx * half * 2, mid[1] - ny * half * 2];
  return `M${xy(a)}Q${xy(c1)} ${xy(b)}Q${xy(c2)} ${xy(a)}Z`;
}

/** 圆点镂空。 */
function dot(r, angle, size) {
  const [x, y] = at(r, angle);
  return `M${round(x - size)} ${round(y)}a${size} ${size} 0 1 0 ${size * 2} 0a${size} ${size} 0 1 0 ${-size * 2} 0Z`;
}

/**
 * @param {{ simple?: boolean }} options simple 只保留八片大花瓣，用在很小的尺寸上。
 */
export function rosettePath({ simple = false } = {}) {
  const parts = [];

  // 外轮廓：八段圆弧拼成的波浪边，弧顶在 0°、45°……，尖角在 22.5°、67.5°……
  const edge = 42;
  const arc = 18;
  let outline = `M${xy(at(edge, -22.5))}`;
  for (let k = 0; k < 8; k++) outline += `A${arc} ${arc} 0 0 1 ${xy(at(edge, k * 45 + 22.5))}`;
  parts.push(`${outline}Z`);

  for (let k = 0; k < 8; k++) parts.push(petal(14, 37, 5.4, k * 45));
  if (simple) {
    parts.push(dot(0, 0, 4.5));
    return parts.join('');
  }

  for (let k = 0; k < 8; k++) parts.push(petal(25, 36, 2.6, k * 45 + 22.5));
  for (let k = 0; k < 8; k++) parts.push(dot(42.6, k * 45, 2));
  for (let k = 0; k < 8; k++) parts.push(petal(6.5, 11.5, 1.7, k * 45 + 22.5));
  parts.push(dot(0, 0, 3.4));
  return parts.join('');
}

export function rosetteSVG(className, options) {
  return (
    `<svg class="${className}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">` +
    `<path fill="currentColor" fill-rule="evenodd" d="${rosettePath(options)}"/></svg>`
  );
}
