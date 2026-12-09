import { splitTone } from './annotate.js';

/** 1mm 对应的 CSS 像素（96dpi）。 */
const MM = 96 / 25.4;
const PAGE_W = 210;
const PAGE_H = 297;

/** 拼音字号、田字格边长、列内留白，都以汉字字号为单位。 */
const K_PY = 0.4;
const K_BOX = 1.2;
const COL_PAD = 0.2;
const COL_GAP = 0.1;

const SENTENCE_END = /[。！？；]/;
const TONES = [
  { py: 'ā', label: '一声平', d: 'M4 6H36', start: 6 },
  { py: 'á', label: '二声扬', d: 'M4 15L36 5', start: 15 },
  { py: 'ǎ', label: '三声拐弯', d: 'M4 9L18 16L36 6', start: 9 },
  { py: 'à', label: '四声降', d: 'M4 5L36 16', start: 5 },
];

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};

function pySpan(pinyin) {
  const span = el('span', 'py');
  const tone = splitTone(pinyin);
  if (tone) span.append(tone.before, el('span', `tm tm--${tone.tone}`, tone.mark), tone.after);
  else span.textContent = pinyin;
  return span;
}

const hzSpan = (text) => el('span', 'hz', text);

/** 一个记号占一格：拼音在上，汉字在下。 */
function cell(token, { grid = false } = {}) {
  if (token.type === 'han') {
    const button = el('button', `cell cell--zh ${grid ? 'cell--grid' : 'cell--plain'}`);
    button.type = 'button';
    button.dataset.key = token.key;
    button.dataset.ch = token.ch;
    button.dataset.py = token.py;
    button.dataset.auto = token.auto;
    button.dataset.readings = token.readings.join(' ');
    if (token.edited) button.dataset.edited = '';
    button.setAttribute('aria-label', `${token.ch}，读作 ${token.py}。点击修改读音`);
    button.append(pySpan(token.py), hzSpan(token.ch));
    return button;
  }

  const span = el('span', `cell cell--${token.type}`);
  if (token.type === 'punct') span.append(el('span', 'py'), hzSpan(token.ch));
  else if (token.type === 'latin') span.append(el('span', 'py'), hzSpan(token.text));
  else span.append(el('span', 'py'));
  return span;
}

/**
 * 把记号按换行切成行；空行变成一小段留白。
 *
 * 标点跟在前一个字后面包成一组，这样行尾放不下时，
 * 掉到下一行的是「字，」而不是孤零零一个标点。
 */
function lines(tokens, { grid = false } = {}) {
  const out = [];
  let current = el('div', 'line');
  let last = null;
  let group = null;

  for (const token of tokens) {
    if (token.type === 'break') {
      out.push(current.children.length ? current : el('div', 'line line--gap'));
      current = el('div', 'line');
      last = null;
      group = null;
      continue;
    }
    const node = cell(token, { grid });
    if (token.type === 'punct' && last) {
      if (!group) {
        group = el('span', 'group');
        last.replaceWith(group);
        group.append(last);
      }
      group.append(node);
      continue;
    }
    current.append(node);
    last = node;
    group = null;
  }
  if (current.children.length) out.push(current);
  return out;
}

function block(className, tokens, grid = false) {
  const wrap = el('div', `block ${className}`);
  wrap.append(...lines(tokens, { grid }));
  return wrap;
}

/** 只有空白和换行的段落等于没写，不上纸。 */
const hasInk = (tokens) => tokens.some((token) => token.type !== 'space' && token.type !== 'break');

function headParts(model, state) {
  const parts = [];
  // 汉字隐藏时，标题和作者也给出田字格，孩子才有地方写；田字格关掉就不画
  const grid = state.grid && state.hz === 'hide';
  if (hasInk(model.title)) parts.push(block('block--title', model.title, grid));
  if (hasInk(model.author)) parts.push(block('block--author', model.author, grid));
  // 第二页起只留一行小字标题
  parts.push(
    el(
      'div',
      'running',
      model.title
        .filter((t) => t.type === 'han')
        .map((t) => t.ch)
        .join(''),
    ),
  );
  return parts;
}

const isBareHead = (model) => !hasInk(model.title) && !hasInk(model.author);

function metaRow() {
  const row = el('div', 'sheet__meta');
  const name = el('span');
  name.append('姓名', el('i'));
  const date = el('span');
  date.append('日期', el('i'));
  row.append(name, date);
  return row;
}

function legend() {
  const wrap = el('div', 'legend');
  wrap.setAttribute('aria-label', '声调口诀');
  TONES.forEach((tone, i) => {
    const item = el('div', `legend__item legend__item--${i + 1}`);
    item.innerHTML =
      '<svg viewBox="0 0 40 20" aria-hidden="true">' +
      `<path d="${tone.d}"/><circle cx="4" cy="${tone.start}" r="2.6"/></svg>`;
    item.append(el('b', 'legend__py', tone.py), el('span', 'legend__label', tone.label));
    wrap.append(item);
  });
  return wrap;
}

function applyState(node, state, col) {
  node.dataset.grid = state.grid ? '1' : '0';
  node.dataset.lines = state.lines ? '1' : '0';
  node.dataset.tone = state.tone ? '1' : '0';
  node.dataset.hz = state.hz;
  node.dataset.py = state.py;
  node.dataset.meta = state.meta ? '1' : '0';
  node.style.setProperty('--size', `${state.size}mm`);
  node.style.setProperty('--col', `${col.toFixed(2)}mm`);
}

function buildSheet(model, state, col, index, total) {
  const sheet = el('article', 'sheet');
  applyState(sheet, state, col);
  if (index > 0) sheet.classList.add('is-compact');
  sheet.setAttribute('aria-label', `第 ${index + 1} 页，共 ${total} 页`);

  const head = el('div', 'sheet__head');
  head.classList.toggle('is-bare', isBareHead(model));
  head.append(...headParts(model, state));

  const content = el('div', 'content');
  const body = el('div', 'sheet__body');
  body.append(content);

  sheet.append(metaRow(), head, body);
  if (total > 1) sheet.append(el('footer', 'sheet__foot', `${index + 1} / ${total}`));
  return sheet;
}

/**
 * 四线三格的四条线放在拼音行的什么位置。
 * 直接量拼音字体的实际度量，字体换了线也贴着字母走。
 */
function pinyinBand(ctx, px) {
  const measure = (text) => ctx.measureText(text);
  const ref = measure('b');
  const ascent = ref.fontBoundingBoxAscent ?? px;
  const descent = ref.fontBoundingBoxDescent ?? px * 0.3;
  const toneTop = measure('ǎ').actualBoundingBoxAscent ?? px * 0.95;
  const xHeight = measure('x').actualBoundingBoxAscent ?? px * 0.5;
  const descender = measure('g').actualBoundingBoxDescent ?? px * 0.25;

  const pad = px * 0.12;
  const top = toneTop + pad;
  const bottom = descender + pad;
  const height = top + bottom + px * 0.2;
  // 行高固定时，基线落在 (行高 − 字体上下高) / 2 + 上高 的位置
  const baseline = (height - (ascent + descent)) / 2 + ascent;
  return {
    k: height / px,
    l1: (baseline - top) / px,
    l2: (baseline - xHeight) / px,
    l3: baseline / px,
    l4: (baseline + bottom) / px,
  };
}

/** 列宽取「田字格加间隙」和「最宽的拼音加留白」里的大者，全页统一，格子才排得齐。 */
function columnWidth(ctx, tokens, state) {
  let widest = 0;
  for (const token of tokens) {
    if (token.type === 'han') widest = Math.max(widest, ctx.measureText(token.py).width);
  }
  const boxed = state.grid || state.hz === 'hide';
  const box = state.size * (boxed ? K_BOX : 1);
  return Math.max(box + state.size * COL_GAP, widest / MM + state.size * COL_PAD);
}

/** 一行比整页还高时，从句末标点处拆成两段；没有标点就对半拆。 */
function splitBlock(block, content) {
  if (!block.classList.contains('line')) return null;
  const units = [...block.children];
  if (units.length < 2) return null;

  const nearest = (test) => {
    let cut = -1;
    let best = Infinity;
    units.forEach((unit, i) => {
      if (i === units.length - 1 || !test(unit.textContent)) return;
      const distance = Math.abs(i + 1 - units.length / 2);
      if (distance < best) {
        best = distance;
        cut = i + 1;
      }
    });
    return cut;
  };
  let cut = nearest((text) => SENTENCE_END.test(text));
  if (cut < 0) cut = nearest((text) => /[，。！？；：、]/.test(text));
  if (cut < 0) cut = Math.ceil(units.length / 2);

  const head = el('div', 'line');
  head.append(...units.slice(0, cut));
  const tail = el('div', 'line');
  tail.append(...units.slice(cut));
  content.replaceChildren(...[...content.children].flatMap((c) => (c === block ? [head, tail] : [c])));
  return [head, tail];
}

/** 把内容块按页高装进各页；第一页有标题区，余下的页只有小标题，可用高度不同。 */
function pack(blocks, content, avails) {
  const gap = parseFloat(getComputedStyle(content).rowGap) || 0;
  const pages = [[]];
  let page = 0;
  let used = 0;
  const queue = [...blocks];

  while (queue.length) {
    const block = queue.shift();
    const avail = avails[Math.min(page, avails.length - 1)];
    const height = block.getBoundingClientRect().height;

    if (height > avail) {
      const parts = splitBlock(block, content);
      if (parts) {
        queue.unshift(...parts);
        continue;
      }
    }

    const need = used > 0 ? height + gap : height;
    if (used > 0 && used + need > avail) {
      page += 1;
      pages.push([]);
      used = 0;
      queue.unshift(block);
      continue;
    }
    pages[page].push(block);
    used += need;
  }
  return pages;
}

function hasWrappedLine(stage) {
  for (const line of stage.querySelectorAll('.content .line')) {
    const first = line.firstElementChild;
    if (first && line.offsetHeight > first.offsetHeight * 1.5) return true;
  }
  return false;
}

export class SheetRenderer {
  /**
   * @param {HTMLElement} stage 放页面的容器
   * @param {HTMLElement} measure 一张隐藏的、同尺寸的纸，用来量高度
   */
  constructor(stage, measure) {
    this.stage = stage;
    this.measure = measure;
    this.ctx = document.createElement('canvas').getContext('2d');
    this.fontPy = getComputedStyle(document.documentElement).getPropertyValue('--font-py').trim();
  }

  render(model, state) {
    const root = document.documentElement;
    const pyPx = state.size * K_PY * MM;
    this.ctx.font = `${pyPx}px ${this.fontPy}`;

    const band = pinyinBand(this.ctx, pyPx);
    root.style.setProperty('--band-k', band.k.toFixed(3));
    root.style.setProperty('--py-l1', band.l1.toFixed(3));
    root.style.setProperty('--py-l2', band.l2.toFixed(3));
    root.style.setProperty('--py-l3', band.l3.toFixed(3));
    root.style.setProperty('--py-l4', band.l4.toFixed(3));

    const col = columnWidth(this.ctx, model.body, state);

    // 先在隐藏的纸上排一遍，量出每块的高度和每页的可用高度。
    //
    // 打印时这张纸被 @media print 的 display:none 藏了起来，clientHeight 和
    // getBoundingClientRect 全是 0：可用高度量成 0，整首诗就被塞进一页，
    // 打出来是一张满溢的纸。所以量的时候显式把它显示出来，量完还原。
    const m = this.measure;
    m.style.setProperty('display', 'flex', 'important');

    let pages;
    try {
      applyState(m, state, col);
      const measureHead = m.querySelector('.sheet__head');
      measureHead.classList.toggle('is-bare', isBareHead(model));
      measureHead.replaceChildren(...headParts(model, state));

      const blocks = lines(model.body, { grid: state.grid });
      if (!blocks.length) blocks.push(el('p', 'empty', '在左侧输入诗词，或点一首诗'));
      if (state.legend) blocks.push(legend());
      const content = m.querySelector('.content');
      content.replaceChildren(...blocks);

      const body = m.querySelector('.sheet__body');
      const first = body.clientHeight;
      m.classList.add('is-compact');
      const rest = body.clientHeight;
      m.classList.remove('is-compact');

      pages = pack(blocks, content, [first, rest]);
    } finally {
      m.style.removeProperty('display');
    }

    const fragment = document.createDocumentFragment();
    pages.forEach((list, index) => {
      const sheet = buildSheet(model, state, col, index, pages.length);
      sheet.querySelector('.content').append(...list);
      const frame = el('div', 'frame');
      frame.append(sheet);
      fragment.append(frame);
    });
    this.stage.replaceChildren(fragment);

    return { pages: pages.length, wrapped: hasWrappedLine(this.stage) };
  }

  /** 让整张纸缩放到刚好放进预览区。 */
  fit() {
    const style = getComputedStyle(this.stage);
    const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const padY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const availW = this.stage.clientWidth - padX;
    // 窄屏下预览区随内容变高，不拿高度去压字号，否则会越缩越小
    const scrollable = style.overflowY !== 'visible';
    const availH = scrollable ? this.stage.clientHeight - padY : Infinity;
    const scale = Math.min(availW / (PAGE_W * MM), availH / (PAGE_H * MM), 1.3);
    this.stage.style.setProperty('--scale', Math.max(0.2, scale).toFixed(4));
  }
}
