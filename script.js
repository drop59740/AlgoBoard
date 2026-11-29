/* ============================================================
   DONATE  ← замените на свои реквизиты и ссылки
   ============================================================ */
const DONATE = {
  links: [
    { label: 'Telegram', desc: 'Задать вопрос или предложить идею', url: 'https://t.me/yourusername' }
  ],
  card: {
    number: '2200 1502 6335 9363',
    holder: 'SVIATOSLAV ARTEMEV'
  }
};

/* ============================================================
   UTIL
   ============================================================ */
const el = (tag, attrs = {}, children = []) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k === 'style') n.setAttribute('style', v);
    else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2).toLowerCase(), v);
    else n.setAttribute(k, v);
  }
  for (const c of [].concat(children)) {
    if (c == null) continue;
    n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return n;
};
const uid = (p = 'id') => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const now = () => Date.now();
const fmtDate = (ts) => new Date(ts).toLocaleString('ru-RU', {
  day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit'
});
const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} Б`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / 1024 / 1024).toFixed(1)} МБ`;
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}, children = []) => {
  const n = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  for (const c of [].concat(children)) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  return n;
};

const icons = {
  back: () => svgEl('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M19 12H5M12 5l-7 7 7 7' })]),
  plus: () => svgEl('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, [svgEl('path', { d: 'M12 5v14M5 12h14' })]),
  trash: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15' })]),
  up: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M6 15l6-6 6 6' })]),
  down: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M6 9l6 6 6-6' })]),
  code: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('polyline', { points: '16 18 22 12 16 6' }), svgEl('polyline', { points: '8 6 2 12 8 18' })]),
  gear: () => svgEl('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [
    svgEl('line', { x1: 4, y1: 21, x2: 4, y2: 14 }),
    svgEl('line', { x1: 4, y1: 10, x2: 4, y2: 3 }),
    svgEl('line', { x1: 12, y1: 21, x2: 12, y2: 12 }),
    svgEl('line', { x1: 12, y1: 8, x2: 12, y2: 3 }),
    svgEl('line', { x1: 20, y1: 21, x2: 20, y2: 16 }),
    svgEl('line', { x1: 20, y1: 12, x2: 20, y2: 3 }),
    svgEl('line', { x1: 1, y1: 14, x2: 7, y2: 14 }),
    svgEl('line', { x1: 9, y1: 8, x2: 15, y2: 8 }),
    svgEl('line', { x1: 17, y1: 16, x2: 23, y2: 16 })
  ]),
  star: () => svgEl('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [
    svgEl('polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' })
  ]),
  heartFilled: (size = 32) => svgEl('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor' }, [svgEl('path', { d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' })]),
  close: () => svgEl('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M18 6L6 18M6 6l12 12' })]),
  exit: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9' })]),
  clip: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('rect', { x: 8, y: 2, width: 8, height: 4, rx: 1 }), svgEl('path', { d: 'M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2' })]),
  play: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'currentColor' }, [svgEl('polygon', { points: '6 4 20 12 6 20' })]),
  copy: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('rect', { x: 9, y: 9, width: 13, height: 13, rx: 2 }), svgEl('path', { d: 'M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1' })]),
  sun: () => svgEl('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, [svgEl('circle', { cx: 12, cy: 12, r: 4 }), svgEl('path', { d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' })]),
  moon: () => svgEl('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, [svgEl('path', { d: 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z' })]),
  clipFile: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z' }), svgEl('polyline', { points: '14 2 14 8 20 8' })]),
  download: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3' })]),
  upload: () => svgEl('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12' })]),
  door: () => svgEl('svg', { width: 40, height: 40, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, [svgEl('path', { d: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9' })])
};

/* ============================================================
   IDB
   ============================================================ */
let _dbPromise = null;
function openDB() {
  if (_dbPromise) return _dbPromise;
  _dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') { _dbPromise = null; resolve(null); return; }
    try {
      const req = indexedDB.open('algoboard', 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('projects')) db.createObjectStore('projects', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { _dbPromise = null; resolve(null); };
      req.onblocked = () => { _dbPromise = null; resolve(null); };
    } catch { _dbPromise = null; resolve(null); }
  });
  return _dbPromise;
}

async function dbAction(store, mode, action) {
  const db = await openDB();
  if (!db) return null;
  return new Promise((resolve) => {
    let result = null;
    let failed = false;
    try {
      const tx = db.transaction(store, mode);
      const req = action(tx.objectStore(store));
      req.onsuccess = () => { result = req.result; };
      req.onerror = () => { failed = true; };
      tx.oncomplete = () => resolve(failed ? null : result);
      tx.onerror = () => resolve(null);
      tx.onabort = () => resolve(null);
    } catch { resolve(null); }
  });
}

const idbGetAll = (s) => dbAction(s, 'readonly', (r) => r.getAll());
const idbGet = (s, k) => dbAction(s, 'readonly', (r) => r.get(k));
const idbPut = (s, v) => dbAction(s, 'readwrite', (r) => r.put(v));
const idbDelete = (s, k) => dbAction(s, 'readwrite', (r) => r.delete(k));

/* ============================================================
   KNOWLEDGE
   ============================================================ */
const Knowledge = (() => {
  const data = JSON.parse(document.getElementById('knowledge')?.textContent || '{}');
  return {
    getBoard: (id) => data.boards[id],
    getLanguage: (id) => data.languages[id],
    listBoards: () => Object.entries(data.boards || {}).map(([id, b]) => ({ id, ...b })),
    listLanguages: () => Object.entries(data.languages || {}).map(([id, l]) => ({ id, ...l })),
    boardLanguages: (id) => data.boards[id]?.languages || []
  };
})();

/* ============================================================
   STEP DEFINITIONS
   ============================================================ */
const opts = (arr, fmt = (x) => x) => arr.map((x) => [String(x), String(fmt(x))]);
const STEP_DEFS = {
  on_start:     { title: 'Начало',            kind: 'action',    modes: [], params: [] },

  /* ---- простой режим: готовые команды ---- */
  drive:        { title: 'Ехать',             kind: 'motion',    modes: ['simple'], hint: 'Моторы вперёд или назад', params: [
    { key: 'dir', type: 'select', label: 'направление', options: [['вперёд', 'Вперёд'], ['назад', 'Назад']], def: 'вперёд' },
    { key: 'speed', type: 'select', label: 'скорость', options: opts([25, 50, 75, 100], (v) => v + '%'), def: '50' }
  ]},
  turn:         { title: 'Повернуть',         kind: 'motion',    modes: ['simple'], hint: 'Поворот на месте', params: [
    { key: 'side', type: 'select', label: 'куда', options: [['налево', 'Налево'], ['направо', 'Направо']], def: 'налево' },
    { key: 'angle', type: 'select', label: 'угол', options: opts([45, 90, 180], (v) => v + '°'), def: '90' }
  ]},
  stop_motors:  { title: 'Остановить моторы', kind: 'motion',    modes: ['simple'], hint: 'Полная остановка', params: [] },
  led:          { title: 'Светодиод',         kind: 'io',        modes: ['simple'], hint: 'Включить или выключить', params: [
    { key: 'state', type: 'select', label: 'действие', options: [['включить', 'Включить'], ['выключить', 'Выключить']], def: 'включить' }
  ]},
  beep:         { title: 'Зуммер',            kind: 'io',        modes: ['simple'], hint: 'Короткий сигнал', params: [
    { key: 'ms', type: 'select', label: 'длительность', options: opts([100, 300, 1000], (v) => v + ' мс'), def: '300' }
  ]},
  wait_s:       { title: 'Подождать',         kind: 'time',      modes: ['simple'], hint: 'Пауза в секундах', params: [
    { key: 'sec', type: 'select', label: 'сколько', options: opts([0.1, 0.5, 1, 2, 5], (v) => v + ' с'), def: '1' }
  ]},
  say:          { title: 'Сообщение',         kind: 'action',    modes: ['simple'], hint: 'Вывести текст в консоль', params: [{ key: 'text', type: 'text', label: 'текст', def: 'Привет' }] },
  if_obstacle:  { title: 'Если препятствие близко', kind: 'condition', hasBody: true, modes: ['simple'], hint: 'Датчик расстояния', params: [
    { key: 'cm', type: 'select', label: 'ближе чем', options: opts([5, 10, 20, 30, 50], (v) => v + ' см'), def: '20' }
  ]},

  /* ---- сложный режим: функции Arduino C++ ---- */
  serial_begin: { title: 'Serial.begin',      kind: 'action',    modes: ['advanced'], hint: 'Включить консоль', params: [
    { key: 'baud', type: 'select', label: 'скорость', options: opts([9600, 115200]), def: '9600' }
  ]},
  pin_mode:     { title: 'pinMode',           kind: 'action',    modes: ['advanced'], hint: 'Пин как вход или выход', params: [
    { key: 'pin', type: 'pin', label: 'пин' },
    { key: 'mode', type: 'select', label: 'режим', options: opts(['OUTPUT', 'INPUT', 'INPUT_PULLUP']), def: 'OUTPUT' }
  ]},
  digital_write:{ title: 'digitalWrite',      kind: 'action',    modes: ['advanced'], hint: 'HIGH или LOW на пин', params: [
    { key: 'pin', type: 'pin', label: 'пин' },
    { key: 'value', type: 'select', label: 'значение', options: [['HIGH','HIGH'],['LOW','LOW']], def: 'HIGH' }
  ]},
  pwm_write:    { title: 'analogWrite',       kind: 'action',    modes: ['advanced'], hint: 'ШИМ, 0–255', params: [
    { key: 'pin', type: 'pin', label: 'пин' },
    { key: 'value', type: 'number', label: '0-255', def: 128, min: 0, max: 255 }
  ]},
  digital_read: { title: 'digitalRead',       kind: 'variable',  modes: ['advanced'], hint: 'Прочитать 0/1 в переменную', params: [
    { key: 'pin', type: 'pin', label: 'пин' },
    { key: 'name', type: 'var', label: 'в переменную' }
  ]},
  analog_read:  { title: 'analogRead',        kind: 'variable',  modes: ['advanced'], hint: 'Прочитать датчик в переменную', params: [
    { key: 'pin', type: 'pin', label: 'пин' },
    { key: 'name', type: 'var', label: 'в переменную' }
  ]},
  wait:         { title: 'delay',             kind: 'time',      modes: ['advanced'], hint: 'Пауза в миллисекундах', params: [{ key: 'ms', type: 'number', label: 'миллисекунд', def: 500, min: 0 }] },
  serial_print: { title: 'Serial.println',    kind: 'action',    modes: ['advanced'], hint: 'Текст в консоль', params: [{ key: 'value', type: 'text', label: 'значение', def: 'Hello' }] },
  if_cmp:       { title: 'if (переменная)',   kind: 'condition', hasBody: true, modes: ['advanced'], hint: 'Сравнение переменной с числом', params: [
    { key: 'name', type: 'var', label: 'переменная' },
    { key: 'cmp', type: 'select', label: 'знак', options: opts(['>', '<', '==', '!=', '>=', '<=']), def: '>' },
    { key: 'value', type: 'number', label: 'число', def: 500 }
  ]},
  if:           { title: 'if (условие)',      kind: 'condition', hasBody: true, modes: ['advanced'], hint: 'Своё условие текстом', params: [{ key: 'condition', type: 'text', label: 'условие', def: 'true' }] },
  repeat:       { title: 'Повторить',         kind: 'loop',      hasBody: true, modes: ['simple', 'advanced'], hint: 'Цикл N раз', params: [{ key: 'count', type: 'number', label: 'раз', def: 3, min: 1 }] },
  var_set:      { title: 'Задать переменную', kind: 'variable',  modes: ['advanced'], hint: 'x = значение', params: [
    { key: 'name', type: 'var', label: 'переменная' },
    { key: 'value', type: 'text', label: 'значение', def: '0' }
  ]},
  function_call:{ title: 'Вызов функции',     kind: 'function',  modes: ['advanced'], hint: 'Своя функция', params: [{ key: 'name', type: 'func', label: 'функция' }] }
};

function createStep(op, params) {
  const def = STEP_DEFS[op] || {};
  const defaults = {};
  for (const p of def.params || []) defaults[p.key] = p.def !== undefined ? p.def : '';
  return {
    id: uid('step'),
    kind: def.kind || 'action',
    op,
    params: { ...defaults, ...(params || {}) },
    ...(def.hasBody ? { children: { body: [] } } : {})
  };
}

/* ============================================================
   DOMAIN + TREE OPS
   ============================================================ */
function createProject({ name, description = '', board = 'arduino-uno', language = 'cpp', mode = 'simple' }) {
  return {
    id: uid('proj'),
    name: name.slice(0, 60),
    description,
    createdAt: now(),
    updatedAt: now(),
    board, language, mode,
    components: [], pins: [], variables: [], functions: [],
    algorithm: { setup: [], loop: [], functions: {} },
    schemaVersion: 2
  };
}

function normalizeStep(step) {
  if (!step || typeof step !== 'object') return step;
  const def = STEP_DEFS[step.op];
  if (def) {
    step.kind = step.kind || def.kind;
    step.params = step.params || {};
    for (const pd of def.params || []) {
      if (step.params[pd.key] === undefined) {
        step.params[pd.key] = pd.def !== undefined ? pd.def : '';
      }
    }
    if (def.hasBody) {
      step.children = step.children || { body: [] };
      step.children.body = step.children.body || [];
    }
  }
  if (step.children) {
    for (const k in step.children) {
      if (Array.isArray(step.children[k])) step.children[k].forEach(normalizeStep);
    }
  }
  return step;
}

function normalizeProject(p) {
  if (p.mode !== 'simple' && p.mode !== 'advanced') p.mode = 'advanced';
  p.components = p.components || [];
  p.pins = p.pins || [];
  p.variables = p.variables || [];
  p.functions = p.functions || [];
  p.algorithm = p.algorithm || { setup: [], loop: [], functions: {} };
  p.algorithm.setup = p.algorithm.setup || [];
  p.algorithm.loop = p.algorithm.loop || [];
  p.algorithm.functions = p.algorithm.functions || {};
  p.algorithm.setup.forEach(normalizeStep);
  p.algorithm.loop.forEach(normalizeStep);
  return p;
}

function findStep(tree, id) {
  for (let i = 0; i < tree.length; i++) {
    const s = tree[i];
    if (s.id === id) return { list: tree, index: i, step: s };
    if (s.children) {
      for (const k in s.children) {
        if (Array.isArray(s.children[k])) {
          const r = findStep(s.children[k], id);
          if (r) return r;
        }
      }
    }
  }
  return null;
}
function removeStepById(tree, id) {
  const r = findStep(tree, id);
  if (!r) return false;
  r.list.splice(r.index, 1);
  return true;
}
function moveStepById(tree, id, delta) {
  const r = findStep(tree, id);
  if (!r) return false;
  const { list, index } = r;
  const ni = index + delta;
  if (ni < 0 || ni >= list.length) return false;
  const [item] = list.splice(index, 1);
  list.splice(ni, 0, item);
  return true;
}
function countSteps(list) {
  let n = 0;
  for (const s of list) {
    n++;
    if (s.children) for (const k in s.children) n += countSteps(s.children[k]);
  }
  return n;
}

/* ============================================================
   PSEUDOCODE
   ============================================================ */
function renderPseudocode(step, mode = 'advanced') {
  const lines = [];
  const params = step.params || {};
  const children = step.children?.body || [];
  const nested = (open, close) => {
    lines.push(open);
    for (const c of children) renderPseudocode(c, mode).forEach((l) => lines.push('  ' + l));
    if (close) lines.push(close);
  };
  switch (step.op) {
    case 'on_start':      lines.push('// начало'); break;
    case 'drive':         lines.push(`Ехать ${params.dir} со скоростью ${params.speed}%`); break;
    case 'turn':          lines.push(`Повернуть ${params.side} на ${params.angle}°`); break;
    case 'stop_motors':   lines.push('Остановить моторы'); break;
    case 'led':           lines.push(`Светодиод: ${params.state}`); break;
    case 'beep':          lines.push(`Пикнуть зуммером ${params.ms} мс`); break;
    case 'wait_s':        lines.push(`Подождать ${params.sec} с`); break;
    case 'say':           lines.push(`Сообщить в консоль: «${params.text ?? ''}»`); break;
    case 'if_obstacle':   nested(`Если препятствие ближе ${params.cm} см:`); break;
    case 'serial_begin':  lines.push(`Serial.begin(${params.baud});`); break;
    case 'pin_mode':      lines.push(`pinMode(${params.pin || '?'}, ${params.mode});`); break;
    case 'digital_read':  lines.push(`${params.name || '?'} = digitalRead(${params.pin || '?'});`); break;
    case 'analog_read':   lines.push(`${params.name || '?'} = analogRead(${params.pin || '?'});`); break;
    case 'wait':          lines.push(`delay(${params.ms ?? 0});`); break;
    case 'digital_write': lines.push(`digitalWrite(${params.pin || '?'}, ${params.value || 'LOW'});`); break;
    case 'pwm_write':     lines.push(`analogWrite(${params.pin || '?'}, ${params.value ?? 0});`); break;
    case 'serial_print':  lines.push(`Serial.println(${JSON.stringify(params.value ?? '')});`); break;
    case 'if_cmp':        nested(`if (${params.name || '?'} ${params.cmp} ${params.value ?? 0}) {`, '}'); break;
    case 'if':            nested(`if (${params.condition || 'true'}) {`, '}'); break;
    case 'repeat':
      if (mode === 'simple') nested(`Повторить ×${params.count ?? 0}:`);
      else nested(`for (int i = 0; i < ${params.count ?? 0}; i++) {`, '}');
      break;
    case 'var_set':       lines.push(`${params.name || '?'} = ${params.value ?? '0'};`); break;
    case 'function_call': lines.push(`${params.name || '?'}();`); break;
    default:              lines.push(`// ${step.op}`);
  }
  return lines;
}

function walkSteps(list, fn) {
  for (const s of list) {
    fn(s);
    if (s.children) for (const k in s.children) walkSteps(s.children[k], fn);
  }
}

function validateProject(p) {
  const out = [], add = (level, text) => out.push({ level, text });
  const { setup, loop } = p.algorithm;
  if (!setup.length && !loop.length) return [{ level: 'warn', text: 'Алгоритм пуст — добавьте шаги на вкладке «Алгоритм».' }];
  if (!loop.length) add('warn', 'Секция Loop пуста — после старта робот ничего не будет повторять.');
  const bpins = new Map((Knowledge.getBoard(p.board)?.pins || []).map((x) => [x.id, x]));
  const vars = new Set((p.variables || []).map((v) => v.name));
  const declared = new Set((p.pins || []).map((x) => x.pin));
  const all = [...setup, ...loop], inMode = new Set(), warned = new Set();
  walkSteps(all, (s) => { if (s.op === 'pin_mode') inMode.add(s.params.pin); });
  walkSteps(all, (s) => {
    const def = STEP_DEFS[s.op];
    if (!def) return;
    const t = `«${def.title}»`;
    if (def.hasBody && !(s.children?.body || []).length) add('warn', `Шаг ${t} пустой — внутри нет шагов.`);
    for (const pd of def.params || []) {
      const v = s.params[pd.key];
      if (pd.type === 'pin') {
        const bp = bpins.get(v);
        if (!bp) { add('error', `Шаг ${t}: пина ${v || '—'} нет на этой плате.`); continue; }
        if (s.op === 'pwm_write' && !bp.modes.includes('pwm')) add('error', `Пин ${bp.label} не умеет ШИМ — выберите пин с PWM.`);
        if (s.op === 'analog_read' && !bp.modes.some((m) => m === 'analog' || m === 'adc')) add('error', `Пин ${bp.label} не читает аналоговый сигнал.`);
        if (['digital_write', 'pwm_write', 'digital_read'].includes(s.op) && !declared.has(v) && !inMode.has(v) && !warned.has(v)) {
          warned.add(v);
          add('warn', `Пин ${bp.label} не объявлен: добавьте его на вкладке «Пины» или шагом pinMode.`);
        }
      }
      if (pd.type === 'var' && !vars.has(v)) add('error', `Шаг ${t}: переменной «${v || '—'}» нет на вкладке «Переменные».`);
      if (pd.type === 'number') {
        const n = Number(v);
        if (!Number.isFinite(n) || (pd.min !== undefined && n < pd.min) || (pd.max !== undefined && n > pd.max)) add('error', `Шаг ${t}: значение «${pd.label}» вне допустимого диапазона.`);
      }
    }
  });
  return out;
}

/* ============================================================
   APP STATE
   ============================================================ */
const App = {
  state: {
    current: null,
    tab: 'algorithm',
    settings: {
      theme: 'light',
      motion: true,
      notifications: true,
      confirmDelete: true,
      defaultBoard: '',
      defaultLang: ''
    }
  }
};

function setThemeColor(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1424' : '#f8f5ed');
}
function applyMotion(on) {
  document.documentElement.setAttribute('data-motion', on ? 'on' : 'off');
}

async function loadSettings() {
  const keys = ['theme', 'motion', 'notifications', 'confirmDelete', 'defaultBoard', 'defaultLang'];
  for (const k of keys) {
    const row = await idbGet('settings', k);
    if (row && row.value !== undefined) App.state.settings[k] = row.value;
  }
  document.documentElement.setAttribute('data-theme', App.state.settings.theme);
  applyMotion(App.state.settings.motion);
  setThemeColor(App.state.settings.theme);
}

async function saveSetting(key, value) {
  App.state.settings[key] = value;
  await idbPut('settings', { key, value });
}

/* ============================================================
   UI PRIMITIVES
   ============================================================ */
const Toast = {
  show(msg, type = '') {
    if (!App.state.settings.notifications) return;
    const r = document.getElementById('toast-root');
    const t = el('div', { class: `toast ${type}`, text: msg });
    r.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'opacity 0.25s, transform 0.25s';
      t.style.opacity = '0';
      t.style.transform = 'translateY(12px)';
      setTimeout(() => t.remove(), 250);
    }, 2400);
  }
};

const Sheet = {
  previousFocus: null,
  onClose: null,
  open({ title, content, onClose }) {
    const r = document.getElementById('sheet-root');
    r.innerHTML = '';
    this.previousFocus = document.activeElement;
    this.onClose = onClose || null;

    const root = el('div', { style: 'position:absolute;inset:0' });
    root.appendChild(el('div', { class: 'sheet-backdrop', onClick: () => this.close() }));

    const sheet = el('div', { class: 'sheet' }, [
      el('div', { class: 'sheet-header' }, [
        el('h3', { text: title }),
        el('button', { class: 'btn icon sm ghost', 'aria-label': 'Закрыть', onClick: () => this.close() }, [icons.close()])
      ]),
      el('div', { class: 'sheet-body' }, content)
    ]);

    sheet.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = sheet.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    root.appendChild(sheet);
    r.appendChild(root);
    r.hidden = false;
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      const f = sheet.querySelector('input, select, textarea, button');
      if (f) f.focus();
    }, 60);
  },
  replace({ title, content, onClose }) {
    const r = document.getElementById('sheet-root');
    if (r.hidden) return this.open({ title, content, onClose });
    const h3 = r.querySelector('.sheet-header h3');
    const body = r.querySelector('.sheet-body');
    if (!h3 || !body) return this.open({ title, content, onClose });
    h3.textContent = title;
    body.innerHTML = '';
    body.appendChild(content);
    if (onClose !== undefined) this.onClose = onClose;
    setTimeout(() => {
      const f = body.querySelector('input, select, textarea, button');
      if (f) f.focus();
    }, 60);
  },
  close(silent = false) {
    const r = document.getElementById('sheet-root');
    const wasOpen = !r.hidden;
    r.hidden = true;
    r.innerHTML = '';
    document.body.style.overflow = '';
    const onClose = this.onClose;
    this.onClose = null;
    if (this.previousFocus && document.contains(this.previousFocus) && typeof this.previousFocus.focus === 'function') {
      try { this.previousFocus.focus(); } catch {}
    }
    this.previousFocus = null;
    if (wasOpen && onClose && !silent) onClose();
  }
};

const Confirm = {
  _finish: null,
  ask({ title, message, confirmText = 'Удалить', force = false }) {
    const needConfirm = force || App.state.settings.confirmDelete;
    if (!needConfirm) return Promise.resolve(true);
    return new Promise((resolve) => {
      const r = document.getElementById('confirm-root');
      r.innerHTML = '';
      const finish = (v) => {
        r.hidden = true;
        r.innerHTML = '';
        document.body.style.overflow = '';
        Confirm._finish = null;
        resolve(v);
      };
      Confirm._finish = finish;

      r.appendChild(el('div', { class: 'confirm-backdrop', onClick: () => finish(false) }));
      r.appendChild(el('div', { class: 'confirm-box', role: 'dialog', 'aria-modal': 'true' }, [
        el('h3', { text: title }),
        el('p', { text: message }),
        el('div', { class: 'confirm-actions' }, [
          el('button', { class: 'btn ghost', text: 'Отмена', onClick: () => finish(false) }),
          el('button', { class: 'btn danger', text: confirmText, onClick: () => finish(true) })
        ])
      ]));
      r.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  }
};

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const sheet = document.getElementById('sheet-root');
  if (sheet && !sheet.hidden) { Sheet.close(); return; }
  const confirm = document.getElementById('confirm-root');
  if (confirm && !confirm.hidden && Confirm._finish) Confirm._finish(false);
});

function exitApp() { showGoodbye(); }
function showGoodbye() {
  if (document.getElementById('exit-overlay')) return;
  const overlay = el('div', { class: 'exit-overlay', id: 'exit-overlay' }, [
    el('div', { class: 'exit-badge' }, [icons.door()]),
    el('h1', { text: 'До встречи' }),
    el('p', { text: 'Все проекты сохранены в браузере. Можно закрыть вкладку — при возврате данные останутся на месте.' }),
    el('button', {
      class: 'btn primary',
      onClick: () => { overlay.remove(); location.hash = '#/projects'; }
    }, 'Вернуться')
  ]);
  document.body.appendChild(overlay);
}

/* ============================================================
   PROJECTS SCREEN
   ============================================================ */
const ProjectsScreen = {
  async render() {
    const snapshot = location.hash;
    const raw = await idbGetAll('projects');
    if (location.hash !== snapshot) return;

    const all = (raw || []).slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const app = document.getElementById('app');
    app.innerHTML = '';

    // Шапка: [AlgoBoard] ... [⭐ донат] [⚙ настройки] [→ выход]
    app.appendChild(el('div', { class: 'topbar' }, [
      el('div', { class: 'grow' }, [
        el('h1', { text: 'AlgoBoard' }),
        el('div', { class: 'sub', text: 'Собери алгоритм для робота — без кода' })
      ]),
      el('button', { class: 'btn icon ghost', 'aria-label': 'Поддержать проект', onClick: () => location.hash = '#/donate' }, [icons.star()]),
      el('button', { class: 'btn icon ghost', 'aria-label': 'Настройки', onClick: () => location.hash = '#/settings' }, [icons.gear()]),
      el('button', { class: 'btn icon ghost', 'aria-label': 'Выйти из приложения', onClick: exitApp }, [icons.exit()])
    ]));

    app.appendChild(el('button', {
      class: 'btn primary',
      style: 'width:100%;min-height:52px;margin-bottom:10px;font-size:15px',
      onClick: () => location.hash = '#/wizard'
    }, [icons.plus(), 'Новый проект']));

    const importInput = el('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
    importInput.addEventListener('change', async () => {
      const f = importInput.files?.[0];
      if (!f) return;
      try {
        const text = await f.text();
        const data = JSON.parse(text);
        if (!data.name || !data.algorithm || !Array.isArray(data.algorithm.setup)) throw new Error('invalid');
        const p = normalizeProject(data);
        p.id = uid('proj');
        p.createdAt = p.createdAt || now();
        p.updatedAt = now();
        const ok = await idbPut('projects', p);
        if (ok == null) throw new Error('save failed');
        Toast.show('Проект импортирован', 'success');
        this.render();
      } catch {
        Toast.show('Не удалось импортировать файл', 'error');
      } finally {
        importInput.value = '';
      }
    });
    app.appendChild(importInput);

    app.appendChild(el('div', { style: 'display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap' }, [
      el('button', { class: 'btn', style: 'flex:1;min-width:140px', onClick: () => importInput.click() }, [icons.upload(), 'Импорт .json'])
    ]));

    if (!all.length) {
      app.appendChild(el('div', { class: 'empty' }, [
        el('strong', { text: 'Пока нет проектов' }),
        el('span', { text: 'Создайте первый — выберите плату и соберите алгоритм' })
      ]));
      return;
    }

    all.forEach((p, i) => {
      const board = Knowledge.getBoard(p.board);
      const total = countSteps(p.algorithm?.setup || []) + countSteps(p.algorithm?.loop || []);
      app.appendChild(el('div', { class: 'card', style: `--i:${i}` }, [
        el('div', { class: 'row between' }, [
          el('div', { class: 'grow' }, [
            el('div', { class: 'proj-title', text: p.name }),
            el('div', { class: 'proj-meta', text: `${board?.name || p.board} · ${p.mode === 'simple' ? 'Простой' : 'Сложный'} · ${total} шагов · ${fmtDate(p.updatedAt || p.createdAt || now())}` })
          ]),
          el('button', { class: 'btn sm blue', onClick: () => location.hash = `#/editor/${p.id}` }, [icons.play(), 'Открыть'])
        ]),
        el('div', { style: 'display:flex;gap:8px;margin-top:14px;flex-wrap:wrap' }, [
          el('button', { class: 'btn sm ghost', style: 'flex:1', onClick: () => this.exportProject(p) }, [icons.download(), 'Экспорт']),
          el('button', { class: 'btn sm danger', style: 'flex:1', onClick: async () => {
            const ok = await Confirm.ask({ title: 'Удалить проект?', message: `«${p.name}» будет удалён без возможности восстановления.` });
            if (ok) {
              await idbDelete('projects', p.id);
              Toast.show('Удалено');
              this.render();
            }
          }}, [icons.trash(), 'Удалить'])
        ])
      ]));
    });
  },

  exportProject(p) {
    const blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(p.name || 'project').replace(/[^\wа-яА-Я\-]+/g, '_')}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
};

/* ============================================================
   WIZARD SCREEN
   ============================================================ */
const WizardScreen = {
  state: null,
  render() {
    this.state = {
      step: 1,
      name: '',
      description: '',
      board: App.state.settings.defaultBoard || '',
      lang: App.state.settings.defaultLang || '',
      mode: 'simple'
    };
    this.draw();
  },
  goBack() {
    if (this.state.step === 1) { location.hash = '#/projects'; return; }
    this.state.step--;
    this.draw();
  },
  draw() {
    const app = document.getElementById('app');
    app.innerHTML = '';
    app.appendChild(el('div', { class: 'topbar' }, [
      el('button', { class: 'btn icon ghost', 'aria-label': 'Назад', onClick: () => this.goBack() }, [icons.back()]),
      el('div', { class: 'grow' }, [
        el('h1', { text: 'Новый проект' }),
        el('div', { class: 'sub', text: `Шаг ${this.state.step} из 4` })
      ])
    ]));

    if (this.state.step === 1) {
      const nameInp = el('input', { type: 'text', placeholder: 'Например, умная теплица', maxlength: 60, value: this.state.name });
      const descInp = el('input', { type: 'text', placeholder: 'Краткое описание (необязательно)', maxlength: 120, value: this.state.description });

      const proceed = () => {
        const name = nameInp.value.trim();
        if (!name) return Toast.show('Введите название', 'error');
        this.state.name = name;
        this.state.description = descInp.value.trim();
        this.state.step = 2;
        this.draw();
      };
      nameInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') proceed(); });
      descInp.addEventListener('keydown', (e) => { if (e.key === 'Enter') proceed(); });

      const card = el('div', { class: 'card' }, [
        el('div', { class: 'field' }, [el('label', { text: 'Название проекта' }), nameInp]),
        el('div', { class: 'field' }, [el('label', { text: 'Описание' }), descInp]),
        el('button', { class: 'btn primary', style: 'width:100%', text: 'Далее', onClick: proceed })
      ]);

      if (App.state.settings.defaultBoard && App.state.settings.defaultLang) {
        const board = Knowledge.getBoard(App.state.settings.defaultBoard);
        const lang = Knowledge.getLanguage(App.state.settings.defaultLang);
        const quickStart = async () => {
          const name = nameInp.value.trim();
          if (!name) return Toast.show('Введите название', 'error');
          this.state.name = name;
          this.state.description = descInp.value.trim();
          this.state.board = App.state.settings.defaultBoard;
          this.state.lang = App.state.settings.defaultLang;
          await this.create();
        };
        card.appendChild(el('button', {
          class: 'btn',
          style: 'width:100%;margin-top:10px',
          onClick: quickStart
        }, [
          icons.play(),
          'Быстрый старт',
          el('span', { class: 'mono', style: 'font-size:11px;color:var(--ink-muted);margin-left:6px;font-weight:400', text: `· ${board?.name || ''} · ${lang?.name || ''}` })
        ]));
      }

      app.appendChild(card);
      setTimeout(() => nameInp.focus(), 100);
    } else if (this.state.step === 2) {
      Knowledge.listBoards().forEach((b, i) => {
        app.appendChild(el('button', {
          class: 'sheet-option',
          style: `--i:${i}`,
          onClick: () => { this.state.board = b.id; this.state.step = 3; this.draw(); }
        }, [
          el('div', { style: 'width:38px;height:38px;border:1.5px solid var(--blue);color:var(--blue);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-weight:700;font-size:13px;border-radius:5px', text: '01' }),
          el('div', { class: 'grow' }, [
            el('div', { class: 'o-title', text: b.name }),
            el('div', { class: 'o-desc', text: `${b.logicLevel} · ${b.languages.length} язык(а)` })
          ])
        ]));
      });
    } else if (this.state.step === 3) {
      Knowledge.boardLanguages(this.state.board).forEach((l, i) => {
        app.appendChild(el('button', {
          class: 'sheet-option',
          style: `--i:${i}`,
          onClick: () => { this.state.lang = l; this.state.step = 4; this.draw(); }
        }, [
          el('div', { style: 'width:38px;height:38px;border:1.5px solid var(--orange);color:var(--orange);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-weight:700;font-size:13px;border-radius:5px', text: '02' }),
          el('div', { class: 'grow' }, [
            el('div', { class: 'o-title', text: Knowledge.getLanguage(l).name }),
            el('div', { class: 'o-desc', text: Knowledge.getLanguage(l).env })
          ])
        ]));
      });
    } else if (this.state.step === 4) {
      [
        ['simple', 'Простой', 'Готовые команды: ехать, повернуть, светодиод. Всё выбирается из списков.'],
        ['advanced', 'Сложный', 'Функции Arduino C++ на английском: pinMode, digitalWrite, analogRead, delay.']
      ].forEach(([id, title, desc], i) => {
        app.appendChild(el('button', {
          class: 'sheet-option',
          style: `--i:${i}`,
          onClick: () => { this.state.mode = id; this.create(); }
        }, [
          el('div', { style: 'width:38px;height:38px;border:1.5px solid var(--green);color:var(--green);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-weight:700;font-size:13px;border-radius:5px', text: id === 'simple' ? 'A' : '</>' }),
          el('div', { class: 'grow' }, [
            el('div', { class: 'o-title', text: title }),
            el('div', { class: 'o-desc', text: desc })
          ])
        ]));
      });
    }
  },
  async create() {
    const p = createProject({
      name: this.state.name,
      description: this.state.description,
      board: this.state.board,
      language: this.state.lang,
      mode: this.state.mode || 'simple'
    });
    const result = await idbPut('projects', p);
    if (result == null) {
      Toast.show('Не удалось сохранить проект. Проверьте доступ к хранилищу.', 'error');
      return;
    }
    location.hash = `#/editor/${p.id}`;
  }
};

/* ============================================================
   EDITOR SCREEN
   ============================================================ */
const EditorScreen = {
  container: null,
  saveTimer: null,

  async render(id) {
    const snapshot = location.hash;
    if (!App.state.current || App.state.current.id !== id) {
      if (App.state.current) await this.flushSave();
      if (location.hash !== snapshot) return;
      const p = await idbGet('projects', id);
      if (location.hash !== snapshot) return;
      if (!p) { location.hash = '#/projects'; return; }
      App.state.current = normalizeProject(p);
      App.state.tab = 'algorithm';
    }
    this.draw();
  },

  draw() {
    const p = App.state.current;
    if (!p) { location.hash = '#/projects'; return; }
    const app = document.getElementById('app');
    app.innerHTML = '';

    app.appendChild(el('div', { class: 'topbar', style: 'gap:6px;flex-wrap:nowrap' }, [
      el('div', { class: 'grow' }, [
        el('h1', { text: p.name }),
        el('div', { class: 'sub', text: `${Knowledge.getBoard(p.board)?.name || p.board} · ${Knowledge.getLanguage(p.language)?.name || p.language} · ${p.mode === 'simple' ? 'Простой' : 'Сложный'}` })
      ]),
      el('button', { class: 'btn sm ghost', onClick: () => this.goBack() }, [icons.back(), 'Назад'])
    ]));

    const tabs = el('div', { class: 'tabs' });
    [
      { id: 'algorithm', label: 'Алгоритм' },
      { id: 'pins', label: 'Пины' },
      { id: 'vars', label: 'Переменные' },
      { id: 'prompt', label: 'Промпт' }
    ].forEach((t) => {
      tabs.appendChild(el('button', {
        class: `tab ${App.state.tab === t.id ? 'active' : ''}`,
        text: t.label,
        onClick: () => { App.state.tab = t.id; this.draw(); }
      }));
    });
    app.appendChild(tabs);

    this.container = el('div', { id: 'editor-content' });
    app.appendChild(this.container);
    this.drawContent();
  },

  async goBack() {
    const ok = await this.flushSave();
    if (!ok) {
      const leave = await Confirm.ask({
        title: 'Не удалось сохранить',
        message: 'Изменения не удалось записать в хранилище. Всё равно выйти?',
        confirmText: 'Выйти',
        force: true
      });
      if (!leave) return;
    }
    App.state.current = null;
    location.hash = '#/projects';
  },

  scheduleSave() {
    this.save().catch((e) => console.error('[AlgoBoard] save error', e));
  },

  async flushSave() {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    return await this.save();
  },

  async save() {
    if (!App.state.current) return true;
    App.state.current.updatedAt = now();
    const result = await idbPut('projects', App.state.current);
    const ok = result != null;
    if (!ok) console.error('[AlgoBoard] failed to write project');
    return ok;
  },

  drawContent() {
    if (!this.container) return;
    this.container.innerHTML = '';
    if (App.state.tab === 'algorithm') this.drawAlgo();
    else if (App.state.tab === 'pins') this.drawPins();
    else if (App.state.tab === 'vars') this.drawVars();
    else if (App.state.tab === 'prompt') this.drawPrompt();
    this.scheduleSave();
  },

  drawAlgo() {
    const p = App.state.current;

    const renderSteps = (list, container, root, prefix = '') => {
      list.forEach((s, i) => {
        const def = STEP_DEFS[s.op] || { title: s.op, kind: 'action', params: [] };
        const num = prefix ? `${prefix}${i + 1}` : String(i + 1).padStart(2, '0');

        const paramParts = (def.params || [])
          .map(pd => {
            const v = s.params[pd.key];
            return (v !== null && v !== undefined && v !== '') ? String(v) : null;
          })
          .filter(x => x !== null);
        const paramsStr = paramParts.join(' · ');

        const editable = (def.params || []).length > 0;
        const bodyEl = el('div', {
          class: `s-body${editable ? ' editable' : ''}`,
          role: editable ? 'button' : null,
          tabindex: editable ? '0' : null,
          onClick: editable ? () => this.editStepDialog(s.id) : null,
          onKeydown: editable ? ((e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.editStepDialog(s.id); }
          }) : null
        }, [
          el('div', { class: 's-title', text: def.title }),
          paramsStr ? el('div', { class: 's-params', text: `> ${paramsStr}` }) : null
        ]);

        const stepEl = el('div', { class: `step kind-${def.kind}`, style: `--i:${i}` }, [
          el('div', { class: 's-num', text: num }),
          el('div', { class: 's-icon' }, [icons.code()]),
          bodyEl,
          el('div', { class: 's-actions' }, [
            el('button', {
              class: 'btn icon sm', 'aria-label': 'Вверх',
              onClick: (e) => { e.stopPropagation(); if (moveStepById(root, s.id, -1)) this.drawContent(); }
            }, [icons.up()]),
            el('button', {
              class: 'btn icon sm', 'aria-label': 'Вниз',
              onClick: (e) => { e.stopPropagation(); if (moveStepById(root, s.id, 1)) this.drawContent(); }
            }, [icons.down()]),
            el('button', {
              class: 'btn icon sm danger', 'aria-label': 'Удалить',
              onClick: (e) => { e.stopPropagation(); if (removeStepById(root, s.id)) this.drawContent(); }
            }, [icons.trash()])
          ])
        ]);
        container.appendChild(stepEl);

        if (s.children) {
          for (const bName in s.children) {
            const branchList = s.children[bName] || [];
            const bodyWrap = el('div', { class: 'step-children' });
            renderSteps(branchList, bodyWrap, root, `${num}.`);
            container.appendChild(bodyWrap);
          }
        }
      });

      container.appendChild(el('button', {
        class: 'add-step-btn',
        onClick: () => this.addStepDialog(list)
      }, [icons.plus(), 'Добавить шаг']));
    };

    this.container.appendChild(el('div', { class: 'mode-seg', role: 'tablist' }, [['simple', 'Простой'], ['advanced', 'Сложный']].map(([id, label]) =>
      el('button', { class: `mode-btn${p.mode === id ? ' active' : ''}`, text: label, role: 'tab', onClick: () => { if (p.mode !== id) { p.mode = id; this.draw(); } } }))));
    this.container.appendChild(el('p', { class: 'mode-hint', text: p.mode === 'simple'
      ? 'Готовые команды: ехать, повернуть, светодиод. Всё выбирается из списков.'
      : 'Функции Arduino C++: pinMode, digitalWrite, analogRead, delay. Пины и значения выбираются в блоках.' }));
    this.container.appendChild(el('div', { class: 'section-title', text: p.mode === 'simple' ? 'Один раз при старте' : 'Setup' }));
    const setup = el('div', { class: 'steps-list' });
    renderSteps(p.algorithm.setup, setup, p.algorithm.setup);
    this.container.appendChild(setup);

    this.container.appendChild(el('div', { class: 'section-title', text: p.mode === 'simple' ? 'Повторять постоянно' : 'Loop' }));
    const loop = el('div', { class: 'steps-list' });
    renderSteps(p.algorithm.loop, loop, p.algorithm.loop);
    this.container.appendChild(loop);
  },

  addStepDialog(targetList) {
    const content = el('div');
    const mode = App.state.current.mode;
    Object.entries(STEP_DEFS).forEach(([op, def], i) => {
      if (!(def.modes || []).includes(mode)) return;
      content.appendChild(el('button', {
        class: 'sheet-option',
        style: `--i:${i}`,
        onClick: () => {
          if ((def.params || []).some((x) => x.type === 'var') && !App.state.current.variables.length) {
            Sheet.close();
            Toast.show('Сначала добавьте переменную на вкладке «Переменные»', 'error');
            return;
          }
          const step = createStep(op);
          targetList.push(step);

          if (!(def.params || []).length) {
            this.drawContent();
            Sheet.close();
            Toast.show(`Добавлено: ${def.title}`, 'success');
            return;
          }

          this.openEditStepSheet(step, { cancelRemoves: true, list: targetList });
        }
      }, [
        el('div', { style: 'width:34px;height:34px;border:1.5px solid var(--blue);color:var(--blue);display:flex;align-items:center;justify-content:center;border-radius:5px' }, [icons.code()]),
        el('div', { class: 'grow' }, [
          el('div', { class: 'o-title', text: def.title }),
          el('div', { class: 'o-desc', text: def.hint || op })
        ])
      ]));
    });
    Sheet.open({ title: 'Выбрать шаг', content });
  },

  editStepDialog(stepId) {
    const p = App.state.current;
    const r = findStep(p.algorithm.setup, stepId) || findStep(p.algorithm.loop, stepId);
    if (!r) return;
    const def = STEP_DEFS[r.step.op];
    if (!def || !(def.params || []).length) return;
    this.openEditStepSheet(r.step);
  },

  openEditStepSheet(step, opts = {}) {
    const p = App.state.current;
    const def = STEP_DEFS[step.op];
    if (!def) { Toast.show('Неизвестный шаг', 'error'); return; }

    const controls = [];
    const form = el('div');

    for (const pd of def.params || []) {
      const ctrl = this.renderParamControl(pd, step, p);
      controls.push({ key: pd.key, ctrl });
      form.appendChild(el('div', { class: 'field' }, [
        el('label', { text: pd.label }),
        ctrl.element
      ]));
    }

    if (!(def.params || []).length) {
      form.appendChild(el('p', {
        class: 'text-sm text-dim',
        style: 'margin:0 0 8px',
        text: 'У этого шага нет параметров.'
      }));
    }

    let saved = false;

    const removeNew = () => {
      if (!opts.cancelRemoves || !opts.list) return;
      const idx = opts.list.indexOf(step);
      if (idx >= 0) opts.list.splice(idx, 1);
    };

    const apply = () => {
      for (const { key, ctrl } of controls) step.params[key] = ctrl.get();
      saved = true;
      Sheet.close(true);
      this.drawContent();
      Toast.show('Сохранено', 'success');
    };

    const cancel = () => {
      if (!saved) removeNew();
      Sheet.close(true);
      this.drawContent();
    };

    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        apply();
      }
    });

    form.appendChild(el('div', { style: 'display:flex;gap:10px;margin-top:8px' }, [
      el('button', { class: 'btn ghost grow', text: 'Отмена', onClick: cancel }),
      el('button', { class: 'btn primary grow', text: 'Сохранить', onClick: apply })
    ]));

    const onExternalClose = () => {
      if (!saved) removeNew();
      this.drawContent();
    };

    Sheet.replace({
      title: def.title,
      content: form,
      onClose: opts.cancelRemoves ? onExternalClose : null
    });
  },

  renderParamControl(pd, step, project) {
    const v = step.params[pd.key];

    if (pd.type === 'number') {
      const attrs = { type: 'number', value: v !== undefined && v !== null ? v : (pd.def ?? 0) };
      if (pd.min !== undefined) attrs.min = pd.min;
      if (pd.max !== undefined) attrs.max = pd.max;
      const inp = el('input', attrs);
      return { element: inp, get: () => {
        const n = Number(inp.value);
        return Number.isFinite(n) ? n : (pd.def ?? 0);
      }};
    }

    if (pd.type === 'select') {
      const sel = el('select', {}, (pd.options || []).map(([val, lab]) => el('option', { value: val, text: lab })));
      sel.value = v ?? pd.def ?? '';
      return { element: sel, get: () => sel.value };
    }

    if (pd.type === 'pin') {
      const board = Knowledge.getBoard(project.board);
      const pins = board?.pins || [];
      if (!pins.length) {
        const inp = el('input', { type: 'text', value: v ?? '', placeholder: 'pin' });
        return { element: inp, get: () => inp.value };
      }
      const sel = el('select', {}, pins.map(bp => el('option', { value: bp.id, text: bp.label })));
      sel.value = v && pins.some(bp => bp.id === v) ? v : pins[0].id;
      return { element: sel, get: () => sel.value };
    }

    if (pd.type === 'var') {
      const vars = project.variables || [];
      if (!vars.length) {
        const inp = el('input', { type: 'text', value: v ?? '', placeholder: 'varName' });
        return { element: inp, get: () => inp.value };
      }
      const sel = el('select', {}, vars.map(vv => el('option', { value: vv.name, text: vv.name })));
      sel.value = v && vars.some(vv => vv.name === v) ? v : vars[0].name;
      return { element: sel, get: () => sel.value };
    }

    if (pd.type === 'func') {
      const fns = project.functions || [];
      if (!fns.length) {
        const inp = el('input', { type: 'text', value: v ?? '', placeholder: 'funcName' });
        return { element: inp, get: () => inp.value };
      }
      const sel = el('select', {}, fns.map(f => el('option', { value: f.name, text: f.name })));
      sel.value = v && fns.some(f => f.name === v) ? v : fns[0].name;
      return { element: sel, get: () => sel.value };
    }

    const inp = el('input', { type: 'text', value: v ?? pd.def ?? '', placeholder: pd.def ?? '' });
    return { element: inp, get: () => inp.value };
  },

  drawPins() {
    const p = App.state.current;
    if (!p.pins.length) {
      this.container.appendChild(el('div', { class: 'empty' }, [
        el('strong', { text: 'Пины не назначены' }),
        el('span', { text: 'Добавьте пины вручную или через компоненты' })
      ]));
    }
    p.pins.forEach((pin, i) => {
      this.container.appendChild(el('div', { class: 'card', style: `--i:${i};padding:16px` }, [
        el('div', { class: 'row between' }, [
          el('div', {}, [
            el('div', { class: 'mono', style: 'font-size:17px;font-weight:700;color:var(--blue)', text: pin.pin }),
            el('div', { class: 'mono', style: 'font-size:12px;color:var(--ink-muted);letter-spacing:0.05em;text-transform:uppercase;margin-top:2px', text: pin.mode })
          ]),
          el('button', {
            class: 'btn icon sm danger',
            'aria-label': 'Удалить пин',
            onClick: () => { p.pins.splice(i, 1); this.drawContent(); }
          }, [icons.trash()])
        ])
      ]));
    });

    this.container.appendChild(el('button', {
      class: 'btn primary',
      style: 'width:100%;margin-top:8px',
      onClick: () => this.addPinDialog()
    }, [icons.plus(), 'Добавить пин']));
  },

  addPinDialog() {
    const p = App.state.current;
    const board = Knowledge.getBoard(p.board);
    const pins = board?.pins || [];
    if (!pins.length) { Toast.show('Плата не поддерживает пины', 'error'); return; }

    const pinSel = el('select', {}, pins.map(bp => el('option', { value: bp.id, text: bp.label })));
    const modeSel = el('select');

    const refreshModes = () => {
      modeSel.innerHTML = '';
      const bp = pins.find(x => x.id === pinSel.value);
      const modes = bp?.modes || ['digital'];
      modes.forEach(m => modeSel.appendChild(el('option', { value: m, text: m })));
    };
    refreshModes();
    pinSel.addEventListener('change', refreshModes);

    const content = el('div', {}, [
      el('div', { class: 'field' }, [el('label', { text: 'Пин' }), pinSel]),
      el('div', { class: 'field' }, [el('label', { text: 'Режим' }), modeSel]),
      el('button', {
        class: 'btn primary', style: 'width:100%', text: 'Добавить',
        onClick: () => {
          if (p.pins.some(x => x.pin === pinSel.value)) {
            return Toast.show('Этот пин уже добавлен', 'error');
          }
          p.pins.push({ pin: pinSel.value, mode: modeSel.value });
          Sheet.close();
          this.drawContent();
        }
      })
    ]);
    Sheet.open({ title: 'Новый пин', content });
  },

  drawVars() {
    const p = App.state.current;
    if (!p.variables.length) {
      this.container.appendChild(el('div', { class: 'empty' }, [
        el('strong', { text: 'Переменных нет' }),
        el('span', { text: 'Добавьте переменные для работы с данными' })
      ]));
    }
    p.variables.forEach((v, i) => {
      this.container.appendChild(el('div', { class: 'card', style: `--i:${i};padding:16px` }, [
        el('div', { class: 'row between' }, [
          el('div', {}, [
            el('div', { class: 'mono', style: 'font-size:16px;font-weight:700;color:var(--ink)', text: v.name }),
            el('div', { class: 'mono', style: 'font-size:12px;color:var(--ink-muted);margin-top:2px', text: `${v.type} = ${v.initial}` })
          ]),
          el('button', {
            class: 'btn icon sm danger',
            'aria-label': 'Удалить переменную',
            onClick: () => { p.variables.splice(i, 1); this.drawContent(); }
          }, [icons.trash()])
        ])
      ]));
    });

    this.container.appendChild(el('button', {
      class: 'btn primary',
      style: 'width:100%;margin-top:8px',
      onClick: () => this.addVarDialog()
    }, [icons.plus(), 'Добавить переменную']));
  },

  addVarDialog() {
    const p = App.state.current;
    const nameInp = el('input', { type: 'text', placeholder: 'myVar' });
    const typeSel = el('select', {}, ['int', 'float', 'bool', 'string'].map(t => el('option', { value: t, text: t })));
    const valInp = el('input', { type: 'text', placeholder: '0' });

    const content = el('div', {}, [
      el('div', { class: 'field' }, [el('label', { text: 'Имя' }), nameInp]),
      el('div', { class: 'field' }, [el('label', { text: 'Тип' }), typeSel]),
      el('div', { class: 'field' }, [el('label', { text: 'Значение' }), valInp]),
      el('button', {
        class: 'btn primary', style: 'width:100%', text: 'Добавить',
        onClick: () => {
          const name = nameInp.value.trim();
          if (!name) return Toast.show('Введите имя', 'error');
          if (!/^[A-Za-z_]\w*$/.test(name)) return Toast.show('Только латиница, цифры и _', 'error');
          if (p.variables.some(v => v.name === name)) return Toast.show('Такая переменная уже есть', 'error');
          p.variables.push({ name, type: typeSel.value, initial: valInp.value || '0' });
          Sheet.close();
          this.drawContent();
        }
      })
    ]);
    Sheet.open({ title: 'Новая переменная', content });
    setTimeout(() => nameInp.focus(), 80);
  },

  drawPrompt() {
    const p = App.state.current;
    const simple = p.mode === 'simple';

    const setupLines = p.algorithm.setup.flatMap(s => renderPseudocode(s, p.mode));
    const loopLines = p.algorithm.loop.flatMap(s => renderPseudocode(s, p.mode));

    const lines = [
      `# AlgoBoard — спецификация прошивки`,
      ``,
      `## Проект`,
      `- Название: ${p.name}`,
      ...(p.description ? [`- Описание: ${p.description}`] : []),
      `- Плата: ${Knowledge.getBoard(p.board)?.name || p.board}`,
      `- Язык: ${Knowledge.getLanguage(p.language)?.name || p.language}`,
      `- Режим алгоритма: ${simple ? 'простой (готовые команды)' : 'сложный (функции Arduino C++)'}`,
      ``,
      `## Пины`,
      ...(p.pins.length ? p.pins.map(pin => `- ${pin.pin}: ${pin.mode}`) : [simple ? '- (подбери сам и опиши схему подключения)' : '- (не задано)']),
      ``,
      `## Переменные`,
      ...(p.variables.length ? p.variables.map(v => `- ${v.type} ${v.name} = ${v.initial};`) : ['- (не задано)']),
      ``,
      simple ? `## Алгоритм (простые команды)` : `## Псевдокод`,
      simple ? '### Один раз при старте' : '### setup()',
      '```',
      setupLines.length ? setupLines.join('\n') : '(пусто)',
      '```',
      simple ? '### Повторять постоянно' : '### loop()',
      '```',
      loopLines.length ? loopLines.join('\n') : '(пусто)',
      '```',
      ``,
      `## Алгоритм (машиночитаемо)`,
      '```json',
      JSON.stringify(p.algorithm, null, 2),
      '```',
      ``,
      `## Задача`,
      simple
        ? `Алгоритм записан простыми командами. Сгенерируй полный код прошивки с setup() и loop(). Подбери драйвер моторов (L298N или TB6612) и, если есть шаг про препятствие, ультразвуковой датчик HC-SR04. Выбери свободные пины платы и в начале ответа дай схему подключения. Скорость в процентах переводи в ШИМ, повороты делай по времени, константу калибровки TURN_MS_PER_90 вынеси в начало файла. Не добавляй неиспользуемые библиотеки.`
        : `Сгенерируй полный код прошивки с setup() и loop(), реализующий алгоритм. Используй только перечисленные пины и переменные. Не добавляй неиспользуемые библиотеки.`
    ];
    const text = lines.join('\n');

    const issues = validateProject(p);
    this.container.appendChild(el('div', { class: 'issues' }, issues.length
      ? issues.map((i) => el('div', { class: `issue ${i.level}`, text: i.text }))
      : [el('div', { class: 'issue ok', text: 'Проверка логики: ошибок не найдено.' })]));
    this.container.appendChild(el('pre', { class: 'prompt-pre', text }));

    const copyText = async () => {
      try {
        await navigator.clipboard.writeText(text);
        Toast.show('Скопировано', 'success');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); Toast.show('Скопировано', 'success'); }
        catch { Toast.show('Не удалось скопировать', 'error'); }
        document.body.removeChild(ta);
      }
    };

    this.container.appendChild(el('div', { style: 'display:flex;gap:10px;margin-top:12px;flex-wrap:wrap' }, [
      el('button', { class: 'btn primary grow', onClick: copyText }, [icons.copy(), 'Копировать']),
      el('button', { class: 'btn', onClick: () => {
        const blob = new Blob([text], { type: 'text/markdown' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${p.name.replace(/[^\wа-яА-Я\-]+/g, '_')}.md`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }}, [icons.clipFile(), 'Скачать .md'])
    ]));
  }
};

/* ============================================================
   SETTINGS SCREEN
   ============================================================ */
const SettingsScreen = {
  async render() {
    const app = document.getElementById('app');
    app.innerHTML = '';
    app.appendChild(el('div', { class: 'topbar' }, [
      el('button', { class: 'btn icon ghost', 'aria-label': 'Назад', onClick: () => location.hash = '#/projects' }, [icons.back()]),
      el('div', { class: 'grow' }, [el('h1', { text: 'Настройки' })])
    ]));

    const s = App.state.settings;

    app.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'section-title', text: 'Тема' }),
      el('div', { class: 'row' }, [
        el('button', { class: `btn ${s.theme === 'light' ? 'primary' : ''}`, style: 'flex:1', onClick: () => this.set('theme', 'light') }, [icons.sun(), 'Бумага']),
        el('button', { class: `btn ${s.theme === 'dark' ? 'primary' : ''}`, style: 'flex:1', onClick: () => this.set('theme', 'dark') }, [icons.moon(), 'Чертёж'])
      ])
    ]));

    app.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'section-title', text: 'Уведомления' }),
      this.switchRow({
        title: 'Всплывающие подсказки',
        desc: 'Показывать уведомления внизу экрана (сохранение, ошибки)',
        key: 'notifications'
      })
    ]));

    app.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'section-title', text: 'Удобство' }),
      this.switchRow({
        title: 'Анимации',
        desc: 'Плавные переходы. Отключите на слабых устройствах',
        key: 'motion'
      }),
      this.switchRow({
        title: 'Подтверждать удаление',
        desc: 'Спрашивать перед удалением проектов',
        key: 'confirmDelete'
      })
    ]));

    const defCard = el('div', { class: 'card' }, [
      el('div', { class: 'section-title', text: 'Значения по умолчанию' }),
      el('p', { class: 'text-sm text-dim', style: 'margin:0 0 14px', text: 'Используются в «Быстром старте» при создании проекта.' })
    ]);
    defCard.appendChild(el('div', { class: 'field' }, [
      el('label', { text: 'Плата' }),
      this.boardSelect()
    ]));
    defCard.appendChild(el('div', { class: 'field', style: 'margin-bottom:0' }, [
      el('label', { text: 'Язык' }),
      this.langSelect()
    ]));
    app.appendChild(defCard);

    const projects = (await idbGetAll('projects')) || [];
    const size = new Blob([JSON.stringify(projects)]).size;
    app.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'section-title', text: 'Данные' }),
      el('div', { class: 'mono text-sm text-dim', style: 'margin-bottom:14px;line-height:1.8' }, [
        el('div', { text: `Проектов: ${projects.length}` }),
        el('div', { text: `Объём: ~${formatSize(size)}` })
      ]),
      el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap' }, [
        el('button', {
          class: 'btn sm ghost',
          style: 'flex:1',
          disabled: projects.length === 0,
          onClick: () => this.exportAll(projects)
        }, [icons.download(), 'Экспорт всех']),
        el('button', {
          class: 'btn sm danger',
          style: 'flex:1',
          disabled: projects.length === 0,
          onClick: () => this.deleteAll(projects.length)
        }, [icons.trash(), 'Очистить'])
      ])
    ]));

    app.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'section-title', text: 'О приложении' }),
      el('div', { style: 'font-size:13px;line-height:1.9;color:var(--ink-dim)' }, [
        el('div', { style: 'font-weight:600;color:var(--ink)', text: 'AlgoBoard v1.4.2' }),
        el('div', { text: 'Визуальный конструктор алгоритмов' }),
        el('div', { style: 'margin-top:6px;color:var(--ink-muted)', text: 'Данные хранятся локально в браузере' })
      ])
    ]));

    app.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'section-title', text: 'Завершение' }),
      el('p', { style: 'font-size:13px;color:var(--ink-muted);line-height:1.6;margin:0 0 14px', text: 'Все проекты сохраняются автоматически. Не забудьте сделать экспорт .json для резервной копии.' }),
      el('button', { class: 'btn danger', style: 'width:100%;min-height:48px', onClick: exitApp }, [icons.exit(), 'Выйти из AlgoBoard'])
    ]));
  },

  switchRow({ title, desc, key }) {
    const value = !!App.state.settings[key];
    const btn = el('button', {
      class: 'switch',
      type: 'button',
      role: 'switch',
      'aria-checked': String(value),
      'aria-label': title,
      onClick: () => this.toggle(key, btn)
    });
    return el('div', { class: 'setting-row' }, [
      el('div', { class: 'row-body' }, [
        el('div', { class: 'row-title', text: title }),
        el('div', { class: 'row-desc', text: desc })
      ]),
      btn
    ]);
  },

  boardSelect() {
    const sel = el('select', {}, [
      el('option', { value: '', text: '— не выбрано —' }),
      ...Knowledge.listBoards().map(b => el('option', { value: b.id, text: b.name }))
    ]);
    sel.value = App.state.settings.defaultBoard || '';
    sel.addEventListener('change', async () => {
      await this.set('defaultBoard', sel.value, { silent: true });
      const validLangs = sel.value ? Knowledge.boardLanguages(sel.value) : [];
      const currentLang = App.state.settings.defaultLang;
      if (currentLang && !validLangs.includes(currentLang)) {
        await this.set('defaultLang', validLangs[0] || '', { silent: true });
      }
      this.render();
    });
    return sel;
  },

  langSelect() {
    const boardId = App.state.settings.defaultBoard;
    const langs = boardId ? Knowledge.boardLanguages(boardId) : [];
    const sel = el('select', {}, [
      el('option', { value: '', text: '— не выбрано —' }),
      ...langs.map(id => el('option', { value: id, text: Knowledge.getLanguage(id)?.name || id }))
    ]);
    sel.value = App.state.settings.defaultLang || '';
    sel.disabled = !boardId;
    sel.addEventListener('change', async () => {
      await this.set('defaultLang', sel.value, { silent: true });
    });
    return sel;
  },

  async toggle(key, btn) {
    const next = !App.state.settings[key];
    btn.setAttribute('aria-checked', String(next));
    await this.set(key, next, { silent: true });
  },

  async set(key, value, { silent = false } = {}) {
    await saveSetting(key, value);
    if (key === 'theme') {
      document.documentElement.setAttribute('data-theme', value);
      setThemeColor(value);
    }
    if (key === 'motion') {
      applyMotion(value);
    }
    if (!silent) this.render();
  },

  exportAll(projects) {
    const bundle = { version: 1, exportedAt: now(), projects };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `algoboard-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    Toast.show('Архив скачан', 'success');
  },

  async deleteAll(count) {
    if (count === 0) return;
    const ok = await Confirm.ask({
      title: 'Удалить все проекты?',
      message: `Будет удалено ${count} проектов. Действие необратимо.`,
      confirmText: 'Удалить всё',
      force: true
    });
    if (!ok) return;
    const projects = (await idbGetAll('projects')) || [];
    for (const p of projects) await idbDelete('projects', p.id);
    Toast.show('Все проекты удалены', 'success');
    this.render();
  }
};

/* ============================================================
   DONATE SCREEN
   ============================================================ */
const DonateScreen = {
  render() {
    const app = document.getElementById('app');
    app.innerHTML = '';

    app.appendChild(el('div', { class: 'topbar' }, [
      el('button', { class: 'btn icon ghost', 'aria-label': 'Назад', onClick: () => location.hash = '#/projects' }, [icons.back()]),
      el('div', { class: 'grow' }, [
        el('h1', { text: 'Поддержать' }),
        el('div', { class: 'sub', text: 'Спасибо, что пользуетесь AlgoBoard' })
      ])
    ]));

    // ---- Hero ----
    app.appendChild(el('div', { class: 'card', style: 'padding:28px 20px;text-align:center' }, [
      el('div', {
        style: 'width:76px;height:76px;margin:0 auto 18px;border:1.5px solid var(--rule);background:var(--orange);color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:3px 3px 0 var(--shadow-color)'
      }, [icons.heartFilled(34)]),
      el('div', {
        style: 'font-size:20px;font-weight:700;letter-spacing:-0.02em;margin-bottom:8px;color:var(--ink)',
        text: 'Сердце проекта'
      }),
      el('p', {
        style: 'margin:0;font-size:14px;line-height:1.6;color:var(--ink-dim);max-width:340px;margin-left:auto;margin-right:auto',
        text: 'AlgoBoard — бесплатный локальный конструктор. Донат — это поддержка разработки, исправления багов и новых фич. Спасибо!'
      })
    ]));

    // ---- Реквизиты карты ----
    app.appendChild(el('div', { class: 'section-title', text: 'Перевод на карту' }));
    app.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'field', style: 'margin-bottom:12px' }, [
        el('label', { text: 'Номер карты' }),
        el('div', { class: 'donate-card-num' }, [
          el('span', { style: 'flex:1', text: DONATE.card.number }),
          el('button', {
            class: 'btn icon sm ghost',
            'aria-label': 'Скопировать номер карты',
            onClick: () => this.copy(DONATE.card.number, 'Номер карты скопирован')
          }, [icons.copy()])
        ])
      ]),
      el('div', { class: 'field', style: 'margin-bottom:0' }, [
        el('label', { text: 'Получатель' }),
        el('div', {
          class: 'mono',
          style: 'font-size:14px;color:var(--ink-dim);padding:6px 0;letter-spacing:0.04em',
          text: DONATE.card.holder
        })
      ])
    ]));

    // ---- Связаться ----
    app.appendChild(el('div', { class: 'section-title', text: 'Связаться' }));
    DONATE.links.forEach((l, i) => {
      app.appendChild(el('button', {
        class: 'donate-link',
        style: `--i:${i}`,
        onClick: () => this.openLink(l.url, l.label)
      }, [
        el('div', {
          style: 'width:38px;height:38px;border:1.5px solid var(--blue);color:var(--blue);border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0'
        }, [icons.star()]),
        el('div', { class: 'grow' }, [
          el('div', { style: 'font-size:15px;font-weight:600;color:var(--ink);line-height:1.3', text: l.label }),
          el('div', { style: 'font-size:12px;color:var(--ink-muted);margin-top:3px', text: l.desc })
        ]),
        el('span', { style: 'color:var(--ink-muted);font-size:16px;flex-shrink:0', text: '→' })
      ]));
    });

    // ---- Футер ----
    app.appendChild(el('div', {
      style: 'margin-top:24px;text-align:center;font-size:12px;color:var(--ink-muted);line-height:1.7'
    }, [
      el('div', { text: 'AlgoBoard не хранит платёжные данные.' }),
      el('div', { text: 'Всё — на вашей стороне.' })
    ]));
  },

  async copy(text, msg = 'Скопировано') {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        Toast.show(msg, 'success');
        return;
      }
      throw new Error('no-clipboard');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        Toast.show(msg, 'success');
      } catch {
        Toast.show('Не удалось скопировать', 'error');
      }
      document.body.removeChild(ta);
    }
  },

  openLink(url, label) {
    if (!url) { Toast.show('Ссылка не настроена', 'error'); return; }
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
      Toast.show(`Открыто: ${label}`, 'success');
    } catch {
      Toast.show('Не удалось открыть ссылку', 'error');
    }
  }
};

/* ============================================================
   FLUSH ON HIDE
   ============================================================ */
function flushOnHide() {
  if (App.state.current) {
    App.state.current.updatedAt = now();
    idbPut('projects', App.state.current).catch(() => {});
  }
}
window.addEventListener('pagehide', flushOnHide);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushOnHide();
});

/* ============================================================
   ROUTER
   ============================================================ */
function router() {
  const hash = location.hash.slice(2) || 'projects';
  const parts = hash.split('/');
  if (parts[0] === 'projects') ProjectsScreen.render();
  else if (parts[0] === 'wizard') WizardScreen.render();
  else if (parts[0] === 'editor') EditorScreen.render(parts[1]);
  else if (parts[0] === 'settings') SettingsScreen.render();
  else if (parts[0] === 'donate') DonateScreen.render();
  else ProjectsScreen.render();
}
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  if (!location.hash) location.hash = '#/projects';
  router();
});