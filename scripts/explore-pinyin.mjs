/**
 * 看看一段文字会被注成什么音，哪些字是多音字。
 *
 * 排查读音问题时用：
 *   node scripts/explore-pinyin.mjs "曲项向天歌"
 *   node scripts/explore-pinyin.mjs --all     # 逐首过一遍预设，只看多音字
 *
 * 打出来的 key 可以直接写进 presets.js 的 fixes，
 * 也可以在页面上点这个字来改读音。
 */
import { annotate } from '../src/lib/annotate.js';
import { PRESETS } from '../src/lib/presets.js';

const args = process.argv.slice(2);
const onlyPoly = args.includes('--all');
const text = args.filter((arg) => !arg.startsWith('--')).join(' ');

const HAN = (tokens) => tokens.filter((token) => token.type === 'han');
const POLY = (tokens) => HAN(tokens).filter((token) => token.readings.length > 1);

/** 一个字一行：字、读音、自定义读音用的键，多音字再列出候选读音。 */
function line(token) {
  const head = `  ${token.ch}  ${token.py}`;
  const key = `  ${token.key}`;
  if (token.readings.length < 2) return `${head.padEnd(14)}${key}`;
  return `${head.padEnd(14)}${key}   多音：${token.readings.join(' / ')}`;
}

function report(label, source, scope) {
  const tokens = annotate(source, { scope });
  const picked = onlyPoly ? POLY(tokens) : HAN(tokens);
  if (!picked.length) return;
  console.log(`\n《${label}》${scope === 'body' ? '' : scope}`);
  for (const token of picked) console.log(line(token));
}

if (onlyPoly) {
  for (const preset of PRESETS) {
    report(preset.title, preset.title, 'title');
    report(preset.title, preset.author, 'author');
    report(preset.title, preset.text, 'body');
  }
  const total = PRESETS.reduce(
    (sum, preset) =>
      sum +
      POLY(annotate(preset.title, { scope: 'title' })).length +
      POLY(annotate(preset.author, { scope: 'author' })).length +
      POLY(annotate(preset.text, { scope: 'body' })).length,
    0,
  );
  console.log(`\n${PRESETS.length} 首诗里共 ${total} 处多音字。`);
} else if (text) {
  report('输入', text, 'body');
} else {
  console.log('用法：node scripts/explore-pinyin.mjs "要检查的文字"');
  console.log('      node scripts/explore-pinyin.mjs --all');
}
