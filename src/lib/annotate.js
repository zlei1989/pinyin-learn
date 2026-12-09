import { pinyin } from 'pinyin-pro';

const HAN = /\p{Script=Han}/u;
const PUNCT = /[，。！？；：、“”‘’（）《》〈〉【】〔〕—…·～「」『』]/;

/** 带声调符号的元音。 */
const TONED = 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
const TONE_OF = {
  ā: 1, á: 2, ǎ: 3, à: 4,
  ē: 1, é: 2, ě: 3, è: 4,
  ī: 1, í: 2, ǐ: 3, ì: 4,
  ō: 1, ó: 2, ǒ: 3, ò: 4,
  ū: 1, ú: 2, ǔ: 3, ù: 4,
  ǖ: 1, ǘ: 2, ǚ: 3, ǜ: 4,
};
const PINYIN_CHARS = new Set([...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZü', ...TONED]);

/**
 * 把一个音节拆成「声调符号之前 / 带调元音 / 之后」，用于给声调着色。
 * 没有声调的音节返回 null。
 */
export function splitTone(syllable) {
  const chars = [...syllable];
  const i = chars.findIndex((c) => TONED.includes(c));
  if (i < 0) return null;
  return {
    before: chars.slice(0, i).join(''),
    mark: chars[i],
    after: chars.slice(i + 1).join(''),
    tone: TONE_OF[chars[i]],
  };
}

/** 手动输入的读音是否合法：只允许拼音字母、ü 和声调符号。 */
export function isPinyin(value) {
  return value.length > 0 && [...value].every((c) => PINYIN_CHARS.has(c));
}

/**
 * 把一段文字逐字注音。
 *
 * 返回的记号与原文字一一对应（换行单独成记号），渲染时一个记号占一格：
 *   han   汉字，带拼音
 *   punct 全角标点
 *   space 空白
 *   latin 连续的拉丁字母、数字等，原样显示
 *   break 换行
 *
 * overrides 的键是 `${scope}:${字}#${该字在本文里第几次出现}`，
 * 这样在别处增删文字不会让已有的校正错位。
 */
export function annotate(text, { scope = 'body', overrides = {} } = {}) {
  const src = String(text ?? '').replace(/\r\n?/g, '\n');
  if (!src) return [];

  const chars = [...src];
  let entries = pinyin(src, { type: 'all', toneType: 'symbol' });
  if (entries.length !== chars.length) {
    // 表情等占两个码元的字符会让库按码元拆分；退化为逐字注音，保证不错位。
    entries = chars.map((ch) =>
      HAN.test(ch)
        ? pinyin(ch, { type: 'all', toneType: 'symbol' })[0]
        : { origin: ch, isZh: false },
    );
  }

  const tokens = [];
  const seen = new Map();
  let latin = '';
  const flush = () => {
    if (!latin) return;
    tokens.push({ type: 'latin', text: latin });
    latin = '';
  };

  for (const entry of entries) {
    const ch = entry.origin;
    if (ch === '\n') {
      flush();
      tokens.push({ type: 'break' });
    } else if (entry.isZh && HAN.test(ch)) {
      flush();
      const n = seen.get(ch) ?? 0;
      seen.set(ch, n + 1);
      const key = `${scope}:${ch}#${n}`;
      const auto = entry.pinyin;
      const py = overrides[key] ?? auto;
      tokens.push({
        type: 'han',
        ch,
        key,
        py,
        auto,
        edited: py !== auto,
        readings: entry.polyphonic?.length ? entry.polyphonic : [auto],
      });
    } else if (PUNCT.test(ch)) {
      flush();
      tokens.push({ type: 'punct', ch });
    } else if (/\s/.test(ch)) {
      flush();
      tokens.push({ type: 'space' });
    } else {
      latin += ch;
    }
  }
  flush();
  return tokens;
}
