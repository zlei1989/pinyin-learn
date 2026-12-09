import './styles/app.css';
import './styles/sheet.css';
import { annotate } from './lib/annotate.js';
import { createPopover } from './lib/popover.js';
import { DEFAULT_PRESET, PRESETS } from './lib/presets.js';
import { rosetteSVG } from './lib/rosette.js';
import { SheetRenderer } from './lib/sheet.js';

const STORE_KEY = 'pinyin-sheet:v1';
const MODES = ['show', 'trace', 'hide'];
const CHECKS = ['grid', 'lines', 'tone', 'legend', 'meta'];
const $ = (id) => document.getElementById(id);

const form = $('form');
const poem = $('poem');
const title = $('title');
const author = $('author');
const size = $('size');
const sizeOut = $('sizeOut');
const presetsEl = $('presets');
const stage = $('stage');
const info = $('info');

function defaults() {
  return {
    presetId: DEFAULT_PRESET.id,
    text: DEFAULT_PRESET.text,
    title: DEFAULT_PRESET.title,
    author: DEFAULT_PRESET.author,
    size: 14,
    hz: 'show',
    py: 'show',
    grid: true,
    lines: true,
    tone: true,
    legend: false,
    meta: true,
    overrides: {},
  };
}

/** 读回上次的内容；本地存储不可用或内容不合法时用默认值。 */
function load() {
  const base = defaults();
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return base;
    const state = { ...base, ...saved };
    // 「页眉团花」已下线，旧存档里的开关不再读，也别再写回去
    delete state.flower;
    for (const key of ['text', 'title', 'author']) {
      if (typeof state[key] !== 'string') state[key] = base[key];
    }
    if (!Number.isFinite(state.size) || state.size < 10 || state.size > 20) state.size = base.size;
    if (!MODES.includes(state.hz)) state.hz = base.hz;
    if (!MODES.includes(state.py)) state.py = base.py;
    for (const key of CHECKS) {
      if (typeof state[key] !== 'boolean') state[key] = base[key];
    }
    state.overrides = Object.fromEntries(
      Object.entries(state.overrides ?? {}).filter(([, v]) => typeof v === 'string'),
    );
    const preset = PRESETS.find((p) => p.id === state.presetId);
    if (preset) {
      Object.assign(state, { text: preset.text, title: preset.title, author: preset.author });
    } else {
      state.presetId = null;
    }
    return state;
  } catch {
    return base;
  }
}

function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // 隐私模式或本地文件限制下存不了，不影响使用
  }
}

let state = load();

const renderer = new SheetRenderer(stage, $('measure'));
const currentPreset = () => PRESETS.find((p) => p.id === state.presetId);

/** 预设自带的人工校正打底，家长自己的修改盖在上面。 */
const effectiveOverrides = () => ({ ...(currentPreset()?.fixes ?? {}), ...state.overrides });

function syncForm() {
  poem.value = state.text;
  title.value = state.title;
  author.value = state.author;
  size.value = String(state.size);
  sizeOut.textContent = `${state.size} mm`;
  for (const input of form.querySelectorAll('input[name="hz"]')) input.checked = input.value === state.hz;
  for (const input of form.querySelectorAll('input[name="py"]')) input.checked = input.value === state.py;
  for (const key of CHECKS) $(key).checked = state[key];
  for (const chip of presetsEl.children) {
    chip.setAttribute('aria-pressed', String(chip.dataset.id === state.presetId));
  }
  growPoem();
}

/** 诗词框跟着内容长高，最多占屏高的四成；再长就在框里自己滚。 */
function growPoem() {
  poem.style.height = 'auto';
  poem.style.height = `${Math.min(poem.scrollHeight, Math.round(window.innerHeight * 0.4))}px`;
}

function render() {
  const overrides = effectiveOverrides();
  const model = {
    body: annotate(state.text, { scope: 'body', overrides }),
    title: annotate(state.title, { scope: 'title', overrides }),
    author: annotate(state.author, { scope: 'author', overrides }),
  };
  const result = renderer.render(model, state);
  info.textContent =
    `A4 纵向 · 共 ${result.pages} 页` +
    (result.wrapped ? ' · 有诗句放不下，折成了两行，调小字号试试' : '');
  persist();
}

// ── 输入 ──────────────────────────────────────────────

let timer = 0;
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    timer = 0;
    render();
  }, 140);
}

function flush() {
  if (!timer) return;
  clearTimeout(timer);
  timer = 0;
  render();
}

/** 文字改动后就不再是某首预设诗了，自带的人工校正也随之失效。 */
function editText(patch) {
  Object.assign(state, patch, { presetId: null });
  syncForm();
  schedule();
}

form.addEventListener('submit', (event) => event.preventDefault());
poem.addEventListener('input', () => editText({ text: poem.value }));
title.addEventListener('input', () => editText({ title: title.value }));
author.addEventListener('input', () => editText({ author: author.value }));

size.addEventListener('input', () => {
  state.size = Number(size.value);
  sizeOut.textContent = `${state.size} mm`;
  schedule();
});

form.addEventListener('change', (event) => {
  const { name, value, checked, type } = event.target;
  if (name === 'hz' || name === 'py') state[name] = value;
  else if (type === 'checkbox' && CHECKS.includes(name)) state[name] = checked;
  else return;
  render();
});

presetsEl.replaceChildren(
  ...PRESETS.map((preset) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.dataset.id = preset.id;
    chip.textContent = preset.title;
    chip.addEventListener('click', () => {
      // 预设里已经校正过的字，以预设为准
      for (const key of Object.keys(preset.fixes)) delete state.overrides[key];
      Object.assign(state, {
        presetId: preset.id,
        text: preset.text,
        title: preset.title,
        author: preset.author,
      });
      syncForm();
      render();
    });
    return chip;
  }),
);

// ── 改读音 ────────────────────────────────────────────

const popover = createPopover($('popover'), {
  onPick(key, pinyin) {
    if (pinyin == null) delete state.overrides[key];
    else state.overrides[key] = pinyin;
    render();
    stage.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
  },
});

stage.addEventListener('click', (event) => {
  const target = event.target.closest('.cell--zh');
  if (target) popover.open(target);
});

// ── 打印与预览 ────────────────────────────────────────

$('print').addEventListener('click', () => {
  flush();
  window.print();
});
window.addEventListener('beforeprint', flush);

if (!/Mac|iPhone|iPad|iPod/.test(`${navigator.userAgentData?.platform ?? ''} ${navigator.platform ?? ''}`)) {
  $('printKey').textContent = 'Ctrl+P';
}

new ResizeObserver(() => renderer.fit()).observe(stage);
window.addEventListener('resize', growPoem);

// ── 启动 ──────────────────────────────────────────────

$('brandFlower').innerHTML = rosetteSVG('brand__flower-svg', { simple: true });

syncForm();
renderer.fit();
render();

// 字体是内嵌的，但首次排版可能早于字体就绪；两套字都到齐后按真实字形重量一次。
Promise.all([
  document.fonts.load('16px "Andika"', 'āǎü'),
  document.fonts.load('16px "LXGW WenKai"', '床'),
])
  .catch(() => {})
  .then(() => render());
