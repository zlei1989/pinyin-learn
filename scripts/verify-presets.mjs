/**
 * 逐字核对预设诗词的读音。
 *
 * 拼音库升级后读音可能变化，多音字也可能被猜错；
 * 这里把每首诗的期望读音写死，一旦对不上就报错，避免悄悄印错。
 */
import { annotate } from '../src/lib/annotate.js';
import { PRESETS } from '../src/lib/presets.js';

const readings = (text, scope, overrides) =>
  annotate(text, { scope, overrides })
    .filter((token) => token.type === 'han')
    .map((token) => token.py)
    .join(' ');

let failed = 0;
let checked = 0;

for (const preset of PRESETS) {
  const overrides = preset.fixes ?? {};
  const cases = [
    ['标题', readings(preset.title, 'title', overrides), preset.expect.title],
    ['作者', readings(preset.author, 'author', overrides), preset.expect.author],
    ['正文', readings(preset.text, 'body', overrides), preset.expect.body],
  ];
  for (const [label, actual, expected] of cases) {
    checked += 1;
    if (actual === expected) continue;
    failed += 1;
    console.error(`✗ 《${preset.title}》${label}\n  期望 ${expected}\n  实际 ${actual}`);
  }
}

// fixes 里写错的键（比如字写错、序号算错）不会生效，这里确认它们真的被用上了
for (const preset of PRESETS) {
  for (const key of Object.keys(preset.fixes ?? {})) {
    const [scope, rest] = key.split(':');
    const [ch, n] = rest.split('#');
    const source = { title: preset.title, author: preset.author, body: preset.text }[scope];
    if (!source || !source.includes(ch)) {
      failed += 1;
      console.error(`✗ 《${preset.title}》的 fixes 里有 ${key}，但${scope}里没有「${ch}」`);
      continue;
    }
    const token = annotate(source, { scope, overrides: preset.fixes }).find((t) => t.key === key);
    if (!token) {
      failed += 1;
      console.error(`✗ 《${preset.title}》的 fixes 里有 ${key}，但第 ${n} 个「${ch}」不存在`);
    } else if (!token.edited) {
      failed += 1;
      console.error(`✗ 《${preset.title}》的 ${key} 没有生效，库本来就读作 ${token.auto}`);
    }
  }
}

if (failed) {
  console.error(`\n${failed} 处读音对不上，共检查 ${checked} 段。`);
  process.exit(1);
}
console.log(`✓ ${PRESETS.length} 首诗、${checked} 段读音全部正确`);
