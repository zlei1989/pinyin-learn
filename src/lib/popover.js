import { isPinyin } from './annotate.js';

/**
 * 改读音的小浮层。打开时列出拼音库给这个字的所有读音，也可以直接输入。
 * @param {HTMLElement} root
 * @param {{ onPick: (key: string, pinyin: string | null) => void }} handlers pinyin 为 null 表示恢复自动读音
 */
export function createPopover(root, { onPick }) {
  const $ = (id) => root.querySelector(`#${id}`);
  const charEl = $('popChar');
  const list = $('popList');
  const input = $('popInput');
  const error = $('popError');
  const reset = $('popReset');
  const closeBtn = $('popClose');

  let cell = null;
  let key = null;

  function close({ refocus = true } = {}) {
    if (root.hidden) return;
    const target = cell;
    root.hidden = true;
    cell = null;
    key = null;
    document.removeEventListener('pointerdown', onOutside, true);
    if (refocus && target?.isConnected) target.focus();
  }

  function onOutside(event) {
    if (root.contains(event.target)) return;
    if (cell?.contains(event.target)) return;
    close();
  }

  function place() {
    const box = cell.getBoundingClientRect();
    const w = root.offsetWidth;
    const h = root.offsetHeight;
    const gap = 10;
    let x = box.left + box.width / 2 - w / 2;
    let y = box.bottom + gap;
    if (y + h > window.innerHeight - 8) y = box.top - h - gap;
    x = Math.max(8, Math.min(x, window.innerWidth - w - 8));
    y = Math.max(8, y);
    root.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }

  function commit(value) {
    const pinyin = value.trim();
    if (!pinyin) return;
    if (!isPinyin(pinyin)) {
      error.textContent = '只能输入拼音字母和声调，比如 qū';
      error.hidden = false;
      input.focus();
      return;
    }
    onPick(key, pinyin);
    close();
  }

  function open(target) {
    close({ refocus: false });
    cell = target;
    key = target.dataset.key;

    charEl.textContent = target.dataset.ch;
    const readings = [...new Set([target.dataset.auto, ...target.dataset.readings.split(' '), target.dataset.py])]
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b, 'zh'));
    list.replaceChildren(
      ...readings.map((reading) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'popover__reading';
        b.textContent = reading;
        b.setAttribute('aria-pressed', String(reading === target.dataset.py));
        b.addEventListener('click', () => {
          onPick(key, reading);
          close();
        });
        return b;
      }),
    );

    input.value = target.dataset.py;
    error.hidden = true;
    reset.hidden = !('edited' in target.dataset);
    root.hidden = false;
    place();
    document.addEventListener('pointerdown', onOutside, true);
    list.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
  }

  closeBtn.addEventListener('click', () => close());
  reset.addEventListener('click', () => {
    onPick(key, null);
    close();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      commit(input.value);
    }
  });
  input.addEventListener('blur', () => {
    if (!root.hidden && input.value.trim() !== cell?.dataset.py) commit(input.value);
  });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      close();
    }
  });
  window.addEventListener('resize', () => close({ refocus: false }));
  window.addEventListener('scroll', () => close({ refocus: false }), true);

  return { open, close };
}
