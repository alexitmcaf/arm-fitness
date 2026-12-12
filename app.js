'use strict';

const plans = [
  {
    name: 'Понеділок · A',
    ex: [
      { title: 'Класичний підйом на біцепс', baseSets: 3, min: 8, max: 10, rest: 120, note: 'Лікті біля тулуба, без розгойдування.' },
      { title: 'Жим гантелей вузьким хватом', baseSets: 3, min: 8, max: 10, rest: 120, note: 'Лежачи на лавці, долоні одна до одної.' },
      { title: 'Молотки', baseSets: 2, min: 10, max: 12, rest: 90, note: 'Нейтральний хват, плавне опускання.' },
      { title: 'Розгинання з-за голови двома руками', baseSets: 2, min: 10, max: 12, rest: 90, note: 'Одна гантель, лікті нерухомі.' }
    ]
  },
  {
    name: 'Середа · B',
    ex: [
      { title: 'Концентрований підйом сидячи', baseSets: 2, min: 10, max: 12, rest: 90, note: 'На кожну руку, лікоть спирається на стегно.' },
      { title: 'Французький жим лежачи', baseSets: 2, min: 10, max: 12, rest: 90, note: 'Рух лише в ліктях, не опускай гантелі на обличчя.' },
      { title: 'Підйом сидячи з поворотом кисті', baseSets: 2, min: 10, max: 12, rest: 90, note: 'Поверни долоню догори без ривка.' },
      { title: 'Розгинання в нахилі', baseSets: 2, min: 12, max: 15, rest: 75, note: 'На кожну руку, опора на лавку.' }
    ]
  },
  {
    name: 'П’ятниця · C',
    ex: [
      { title: 'Одночасний підйом на біцепс', baseSets: 3, min: 12, max: 15, rest: 90, note: 'Не піднімай плечі, контролюй опускання.' },
      { title: 'Розгинання однієї руки з-за голови', baseSets: 3, min: 12, max: 15, rest: 90, note: 'На кожну руку, без болю в плечі.' },
      { title: 'Діагональні молотки', baseSets: 2, min: 12, max: 15, rest: 75, note: 'До протилежної сторони грудей.' },
      { title: 'Віджимання вузьким хватом', baseSets: 2, min: 10, max: 15, rest: 90, note: 'Лікті вздовж тулуба, вага 0 означає власну вагу.' }
    ]
  }
];

const exerciseLibrary = {
  'Класичний підйом на біцепс': {
    slug: 'classic-biceps-curl', muscle: 'Біцепс',
    technique: ['Стань рівно, гантелі біля стегон, долоні дивляться вперед.', 'Піднімай гантелі до плечей без руху ліктів уперед.', 'У верхній точці коротко стисни біцепс і повільно опусти вагу за 2–3 секунди.'],
    mistakes: ['Розгойдування корпусом.', 'Піднімання плечей до вух.', 'Надто швидке опускання ваги.']
  },
  'Жим гантелей вузьким хватом': {
    slug: 'close-grip-dumbbell-bench-press', muscle: 'Трицепс',
    technique: ['Ляж на лавку, гантелі тримай нейтральним хватом над грудьми.', 'Опускай гантелі контрольовано до нижньої частини грудей.', 'Виштовхуй їх угору, тримаючи лікті близько до тулуба.'],
    mistakes: ['Надто широке розведення ліктів.', 'Відрив тазу від лавки.', 'Удар гантелями одна об одну вгорі.']
  },
  'Молотки': {
    slug: 'hammer-curl', muscle: 'Біцепс / передпліччя',
    technique: ['Тримай гантелі нейтральним хватом.', 'Піднімай їх до плечей, не змінюючи положення кисті.', 'Повільно опускай, зберігаючи напруження в руках.'],
    mistakes: ['Залом кисті.', 'Ривки стегнами або попереком.', 'Завалювання ліктів назад.']
  },
  'Розгинання з-за голови двома руками': {
    slug: 'two-hand-overhead-triceps-extension', muscle: 'Трицепс',
    technique: ['Сядь або стань стабільно та тримай одну гантель двома руками над головою.', 'Опускай гантель за голову, згинаючи лише лікті.', 'Розігни руки вгору без надмірного прогину в попереку.'],
    mistakes: ['Роз’їжджання ліктів убік.', 'Перерозгинання спини.', 'Неповна амплітуда руху.']
  },
  'Концентрований підйом сидячи': {
    slug: 'concentration-curl', muscle: 'Біцепс',
    technique: ['Сядь, розстав ноги й упрись ліктем у внутрішню частину стегна.', 'Піднімай гантель лише силою передпліччя.', 'Повільно опускай, не втрачаючи контролю.'],
    mistakes: ['Відрив ліктя від стегна.', 'Поворот корпусу для допомоги.', 'Неповне опускання гантелі.']
  },
  'Французький жим лежачи': {
    slug: 'lying-french-press', muscle: 'Трицепс',
    technique: ['Ляж на лавку, виведи гантелі над плечима.', 'Згинай лікті, опускаючи гантелі до лінії чола або трохи за голову.', 'Розгинай руки вгору, тримаючи плечі стабільними.'],
    mistakes: ['Рух у плечових суглобах замість ліктів.', 'Опускання занадто низько без контролю.', 'Надто великі ваги зі зривом техніки.']
  },
  'Підйом сидячи з поворотом кисті': {
    slug: 'seated-supinating-curl', muscle: 'Біцепс',
    technique: ['Починай рух з нейтрального або напівнейтрального положення.', 'Під час підйому повертай долоню догори.', 'Опускай вагу повільно, повертаючи кисть назад у вихідне положення.'],
    mistakes: ['Занадто різка супінація.', 'Відрив ліктів від тулуба.', 'Прискорене опускання без контролю.']
  },
  'Розгинання в нахилі': {
    slug: 'triceps-kickback', muscle: 'Трицепс',
    technique: ['Упрись в лавку вільною рукою та тримай тулуб стабільним.', 'Підніми плече робочої руки паралельно тулубу.', 'Розгинай лікоть назад до повного випрямлення.'],
    mistakes: ['Опускання плеча вниз.', 'Махове розгинання всім корпусом.', 'Неповне розгинання ліктя.']
  },
  'Одночасний підйом на біцепс': {
    slug: 'simultaneous-biceps-curl', muscle: 'Біцепс',
    technique: ['Піднімай обидві гантелі синхронно.', 'Тримай лікті близько до тулуба.', 'Опускай вагу повільно, зберігаючи напруження.'],
    mistakes: ['Розгойдування корпусом.', 'Піднімання ліктів уперед.', 'Різке кидання гантелей вниз.']
  },
  'Розгинання однієї руки з-за голови': {
    slug: 'one-arm-overhead-triceps-extension', muscle: 'Трицепс',
    technique: ['Підніми гантель над головою однією рукою.', 'Іншою рукою за потреби стабілізуй лікоть.', 'Опускай гантель за голову та розгинай руку вгору без ривка.'],
    mistakes: ['Біль у плечі через надмірну вагу.', 'Відведення ліктя вбік.', 'Рух у попереку замість руки.']
  },
  'Діагональні молотки': {
    slug: 'cross-body-hammer-curl', muscle: 'Біцепс / передпліччя',
    technique: ['Тримай гантелі нейтральним хватом.', 'Піднімай гантель по діагоналі до протилежного плеча.', 'Опускай по тій же траєкторії без повороту тулуба.'],
    mistakes: ['Скручування корпусу.', 'Надмірне відведення ліктя від тулуба.', 'Рух ривком.']
  },
  'Віджимання вузьким хватом': {
    slug: 'close-grip-push-up', muscle: 'Трицепс',
    technique: ['Постав кисті під плечима або трохи вужче.', 'Опускай корпус, тримаючи лікті ближче до тулуба.', 'Виштовхуй себе вгору, зберігаючи лінію корпусу прямою.'],
    mistakes: ['Провисання попереку.', 'Розведення ліктів убік.', 'Коротка амплітуда без контролю.']
  }
};

const dipsProgress = [[2,12,15,'0'],[2,10,12,'0–5'],[3,10,12,'5'],[3,8,12,'5–7,5'],[3,8,12,'7,5–10'],[3,8,12,'10'],[3,8,12,'10–12,5'],[2,10,12,'0']];
const dipTitle = 'Віджимання на паралельних брусах';
exerciseLibrary[dipTitle] = {slug:'parallel-bar-dips',muscle:'Трицепс', technique:['Стань в упор на стійких брусах, корпус майже вертикальний.','Плавно опускайся до комфортної глибини, приблизно до прямого кута в ліктях.','Виштовхуй себе вгору без ривка. Залишай 2–3 повторення в запасі.'],mistakes:['Надмірна глибина або біль у плечах.','Розгойдування і різкі рухи.','Збільшення обтяження без стабільної техніки.']};
const isDip = (d,i,s) => d===2 && i===3 && s?.variant==='dips';
function exerciseFor(w,d,i,s){if(kbFor(d,i,s))return kettlebells[kbFor(d,i,s)];if(!isDip(d,i,s))return plans[d].ex[i];const [baseSets,min,max,kg]=dipsProgress[w-1];return {title:dipTitle,baseSets,min,max,rest:150,note:`Орієнтир додаткової ваги: ${kg} кг. Збільшуй лише за комфортної техніки та запасу 2 повторень. Без пояса тренуйся з власною вагою.`};}
const kettlebells = {"kb-two-curl": {"title": "Підйом гирі на біцепс двома руками", "baseSets": 2, "min": 12, "max": 15, "rest": 90, "note": "Гиря до 18 кг. Залишай 2 повторення в запасі. Записуй повну вагу гирі."}, "kb-overhead-extension": {"title": "Розгинання гирі з-за голови", "baseSets": 2, "min": 10, "max": 15, "rest": 90, "note": "Гиря до 18 кг. Залишай 2 повторення в запасі. Записуй повну вагу гирі."}, "kb-one-curl": {"title": "Підйом гирі на біцепс однією рукою", "baseSets": 2, "min": 8, "max": 12, "rest": 90, "note": "Гиря до 18 кг. Залишай 2 повторення в запасі. Записуй результат слабшої руки."}, "kb-lying-extension": {"title": "Французький жим гирі лежачи", "baseSets": 2, "min": 10, "max": 12, "rest": 90, "note": "Гиря до 18 кг. Залишай 2 повторення в запасі. Записуй повну вагу гирі."}, "kb-concentration": {"title": "Концентрований підйом гирі сидячи", "baseSets": 2, "min": 10, "max": 12, "rest": 90, "note": "Гиря до 18 кг. Залишай 2 повторення в запасі. Записуй результат слабшої руки."}, "kb-press": {"title": "Жим гирі над головою однією рукою", "baseSets": 2, "min": 8, "max": 12, "rest": 120, "note": "Гиря до 18 кг. Залишай 2 повторення в запасі. Записуй результат слабшої руки."}};
const kbSlots = {"0-0":["kb-one-curl","kb-two-curl"],"0-3":["kb-overhead-extension"],"1-0":["kb-concentration"],"1-1":["kb-lying-extension"],"1-2":["kb-one-curl"],"1-3":["kb-press"],"2-0":["kb-two-curl"],"2-1":["kb-overhead-extension"]};
const kbFor=(d,i,s)=>s?.alternatives?.[i] || "";
exerciseLibrary["Підйом гирі на біцепс двома руками"] = {"slug": "kb-two-curl", "muscle": "Біцепс", "technique": ["Тримай ручку двома руками. Згинай лікті без розгойдування. Повільно опускай гирю."], "mistakes": ["Не допомагай корпусом; не заламуй кисті."]};
exerciseLibrary["Розгинання гирі з-за голови"] = {"slug": "kb-overhead-extension", "muscle": "Трицепс", "technique": ["Тримай гирю двома руками над головою. Плавно згинай лікті за голову в комфортній амплітуді. Розігни руки."], "mistakes": ["Перевір фіксацію пластин; не прогинай поперек."]};
exerciseLibrary["Підйом гирі на біцепс однією рукою"] = {"slug": "kb-one-curl", "muscle": "Біцепс", "technique": ["Тримай лікоть біля тулуба, згинай руку плавно. Повтори іншою рукою."], "mistakes": ["Не розгойдуй гирю; тримай зап’ястя нейтрально."]};
exerciseLibrary["Французький жим гирі лежачи"] = {"slug": "kb-lying-extension", "muscle": "Трицепс", "technique": ["Ляж на лавку, надійно тримай ручку двома руками. Згинай лікті, опускаючи гирю за голову лише в контрольованій амплітуді."], "mistakes": ["Не опускай гирю на обличчя; перевір фіксацію пластин."]};
exerciseLibrary["Концентрований підйом гирі сидячи"] = {"slug": "kb-concentration", "muscle": "Біцепс", "technique": ["Сядь, обіпри лікоть на внутрішню частину стегна. Згинай руку без ривка. Повтори іншою рукою."], "mistakes": ["Не відривай лікоть від стегна; не заламуй кисть."]};
exerciseLibrary["Жим гирі над головою однією рукою"] = {"slug": "kb-press", "muscle": "Плечі / трицепс", "technique": ["Почни з гирею біля плеча. Вичави вгору без поштовху ногами, контролюй опускання. Повтори іншою рукою."], "mistakes": ["Не прогинай спину; перевір фіксацію пластин; не працюй через біль."]};
const imageMap = window.ARM_FITNESS_IMAGES || {};
const $ = (s) => document.querySelector(s);
const main = $('#main');
let db, state, tab = 'work', week = 1, day = 0, queue = Promise.resolve(), tick;

const key = () => `${week}-${day}`;
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const fresh = () => ({ version: 1, sessions: {}, measurements: [], deadline: 0 });

function openDB() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('arm-fitness', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('data');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
function load() {
  return new Promise((res, rej) => {
    const r = db.transaction('data').objectStore('data').get('state');
    r.onsuccess = () => res(r.result || fresh());
    r.onerror = () => rej(r.error);
  });
}
function save() {
  const snapshot = structuredClone(state);
  queue = queue.catch(() => {}).then(() => new Promise((res, rej) => {
    const t = db.transaction('data', 'readwrite');
    t.objectStore('data').put(snapshot, 'state');
    t.oncomplete = res;
    t.onerror = () => rej(t.error);
    t.onabort = () => rej(t.error);
  }));
  queue.then(() => { $('#status').textContent = 'Збережено на пристрої'; }, () => { $('#status').textContent = 'Помилка збереження! Експортуй резервну копію.'; });
  return queue;
}
function count(w, d, i) {
  if (w === 1) return d === 1 ? 1 : 2;
  if (w === 2) return 2;
  if (w === 8) return d === 1 ? 1 : 2 - (i >= 2 ? 1 : 0);
  return plans[d].ex[i].baseSets;
}
function session() {
  return state.sessions[key()] || {
    date: today(),
    ...(day===2?{variant:"dips"}:{}),
    completed: false,
    sets: plans[day].ex.map((exercise, i) => Array.from({ length: day===2&&i===3?dipsProgress[week-1][0]:count(week, day, i) }, () => ({ kg: '', reps: '', done: false })))
  };
}
function edit() { return state.sessions[key()] ||= session(); }
function muscleBadge(detail) { return `<span class="pill"><strong>${esc(detail.muscle)}</strong></span>`; }
function illustrationBlock(exercise) {
  const detail = exerciseLibrary[exercise.title];
  const src = imageMap[detail.slug] || '';
  const label = esc(exercise.title);
  if (!src) {
    return `<div class="setting-note">Ілюстрація тимчасово недоступна в цій копії застосунку.</div>`;
  }
  return `
    <button class="illustration-card zoomable" data-src="${src}" data-title="${label}" data-caption="Анатомічна ілюстрація для вправи &quot;${label}&quot; з початковим і кінцевим положенням та виділеними цільовими м'язами.">
      <img src="${src}" alt="Анатомічна ілюстрація вправи ${label}" loading="lazy">
      <strong>${label}</strong>
      <span class="muted">Натисни, щоб збільшити · працює офлайн</span>
    </button>`;
}
function techniqueBlock(exercise) {
  const detail = exerciseLibrary[exercise.title];
  return `
    <div class="technique-box">
      <div class="technique-grid">
        <div><h3>Техніка</h3><ul>${detail.technique.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
        <div><h3>Типові помилки</h3><ul>${detail.mistakes.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
      </div>
    </div>`;
}
function render() { document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab)); ({ work, history, progress, settings }[tab])(); }
function work() {
  const s = session();
  const totalSets = s.sets.flat().length;
  const done = s.sets.flat().filter((x) => x.done).length;
  const note = week === 8 ? 'Полегшений тиждень: зменш навантаження, залишай 3–4 повторення в запасі та сфокусуйся на техніці.' : 'Розминка 5–7 хв. Залишай 1–3 повторення в запасі. Для односторонніх вправ записуй результат слабшої руки.';
  main.innerHTML = `
    <h1>Тренування</h1>
    <section class="hero-card">
      <div class="row">
        <label>Тиждень<select id="week">${Array.from({ length: 8 }, (_, i) => `<option ${week === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label>
        <label>День<select id="day">${plans.map((p, i) => `<option value="${i}" ${day === i ? 'selected' : ''}>${p.name}</option>`).join('')}</select></label>
      </div>
      <div class="history-stats">
        <div class="metric"><span class="muted">Підходи</span><strong>${done} / ${totalSets}</strong></div>
        <div class="metric"><span class="muted">Статус</span><strong>${s.completed ? 'Готово' : 'В роботі'}</strong></div>
      </div>
      <label>Дата<input type="date" id="date" value="${esc(s.date)}"></label>
      <div class="week-note">${note}</div>
    </section>
    ${plans[day].ex.map((_, i) => {const exercise=exerciseFor(week,day,i,s);return `
      <section>
        <div class="exercise-title">
          <div class="exercise-head">
            <div class="exercise-number">${i + 1}</div>
            <div class="exercise-head-text">
              <h2>${esc(exercise.title)}</h2>
              ${muscleBadge(exerciseLibrary[exercise.title])}
              <span class="pill">${s.sets[i].length} × ${exercise.min}–${exercise.max}</span>
              <span class="pill">Відпочинок: <strong>${exercise.rest} с</strong></span>
            </div>
          </div>
        </div>
        <p class="hint">${esc(exercise.note)}</p>
        ${day===2&&i===3?`<label>Варіант вправи<select id="variant"><option value="dips" ${isDip(day,i,s)?'selected':''}>Бруси</option><option value="pushups" ${!isDip(day,i,s)?'selected':''}>Вузькі віджимання</option></select></label>${isDip(day,i,s)?`<label>Власна вага, кг (необов’язково)<input id="bodyweight" type="number" min="20" max="300" step="0.1" value="${esc(s.bodyweight??'')}"></label><p class="hint">У підходах записуй лише додаткову вагу: 0 кг — без обтяження. Власна вага записується окремо.</p>`:''}`:''}
        ${kbSlots[`${day}-${i}`]?`<label>Варіант вправи<select data-kb="${i}"><option value="">${esc(plans[day].ex[i].title)} (гантелі)</option>${kbSlots[`${day}-${i}`].map(k=>`<option value="${k}" ${kbFor(day,i,s)===k?'selected':''}>${esc(kettlebells[k].title)}</option>`).join('')}</select></label>`:''}
        ${illustrationBlock(exercise)}
        <div class="set set-head"><span>№</span><span>${isDip(day,i,s)?"+ кг":"кг"}</span><span>Повт.</span><span>✓</span></div>
        ${s.sets[i].map((x, j) => `
          <div class="set">
            <span>${j + 1}</span>
            <input aria-label="Вага, вправа ${i + 1}, підхід ${j + 1}" type="number" min="0" max="${kbFor(day,i,s)?18:500}" step="0.25" inputmode="decimal" data-i="${i}" data-j="${j}" data-field="kg" value="${esc(x.kg)}">
            <input aria-label="Повторення, вправа ${i + 1}, підхід ${j + 1}" type="number" min="1" max="200" step="1" inputmode="numeric" data-i="${i}" data-j="${j}" data-field="reps" value="${esc(x.reps)}">
            <button aria-label="Відмітити підхід ${j + 1}" aria-pressed="${x.done}" class="${x.done ? 'active' : ''}" data-check="${i},${j}">${x.done ? '✓' : '○'}</button>
          </div>`).join('')}
        <div class="inline-actions"><button class="secondary" data-add="${i}" ${s.sets[i].length>=20?'disabled':''}>+ Додати підхід</button><button class="ghost" data-remove="${i}" ${s.sets[i].length<=1?'disabled':''}>− Останній підхід</button><button class="secondary" data-rest="${exercise.rest}">Таймер ${exercise.rest} с</button></div>
        <details><summary>Опис техніки</summary>${techniqueBlock(exercise)}</details>
        ${suggest(i)}
      </section>`;}).join('')}
    <button class="primary" id="finish" ${done !== totalSets || s.completed ? 'disabled' : ''}>Завершити тренування</button>
    ${s.completed ? '<button id="reopen" class="ghost">Відновити редагування</button>' : ''}`;
  main.querySelectorAll('[data-kb]').forEach(el=>el.onchange=()=>{
    const i=+el.dataset.kb, old=session(), next=el.value;
    if(old.sets[i].some(x=>x.done||x.kg!==''||x.reps!=='')){alert('У вправі вже є записи. Зміни варіант у наступному тренуванні або спочатку очисть підходи.');render();return;}
    const current=edit();current.alternatives ||= {}; if(next)current.alternatives[i]=next;else delete current.alternatives[i];current.completed=false;save();render();
  });
  if($('#variant')) $('#variant').onchange=e=>{
    const next=e.target.value; const old=session();
    if(old.sets[3].some(x=>x.done||x.kg!==''||x.reps!=='')){alert('У цій вправі вже є записи. Щоб не змішувати історію, обери варіант у наступному тренуванні або спочатку очисть підходи цієї вправи.');render();return;}
    const current=edit();current.variant=next;current.sets[3]=Array.from({length:next==='dips'?dipsProgress[week-1][0]:count(week,day,3)},()=>({kg:'',reps:'',done:false}));current.completed=false;save();render();
  };
  if($('#bodyweight')) $('#bodyweight').onchange=e=>{const v=e.target.value;if(v!==''&&(!Number.isFinite(+v)||+v<20||+v>300)){alert('Вкажи власну вагу від 20 до 300 кг.');e.target.value=session().bodyweight??'';return;}edit().bodyweight=v;save();};
  $('#week').onchange = (e) => { week = +e.target.value; render(); };
  $('#day').onchange = (e) => { day = +e.target.value; render(); };
  $('#date').onchange = (e) => { if (e.target.value) { edit().date = e.target.value; save(); } };
  main.querySelectorAll('[data-field]').forEach((el) => {
    el.oninput = () => {
      const x = edit().sets[+el.dataset.i][+el.dataset.j];
      x[el.dataset.field] = el.value;
      x.done = false;
      edit().completed = false;
      save();
      const b=el.parentElement.querySelector('button'); b.classList.remove('active'); b.textContent='○'; b.setAttribute('aria-pressed','false');
      $('#finish').disabled=true;
      main.querySelector('.metric strong').textContent=`${edit().sets.flat().filter(v=>v.done).length} / ${totalSets}`;
      main.querySelectorAll('.metric strong')[1].textContent='В роботі';
    };
  });
  main.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const s=edit(), sets=s.sets[+b.dataset.add]; if(sets.length>=20)return; sets.push({kg:'',reps:'',done:false}); s.completed=false; save(); render();});
  main.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{const s=edit(), sets=s.sets[+b.dataset.remove]; if(sets.length<=1)return; const last=sets.at(-1); if((last.done||last.kg!==''||last.reps!=='')&&!confirm('Видалити останній підхід разом із записаними даними?'))return; sets.pop(); s.completed=false; save(); render();});
  main.querySelectorAll('[data-check]').forEach((b) => {
    b.onclick = () => {
      const [i, j] = b.dataset.check.split(',').map(Number);
      const x = edit().sets[i][j];
      if (!x.done && (!validSet(x)||(kbFor(day,i,session())&&(+x.kg>18||+x.kg<=0)))) return alert('Вкажи допустиму вагу (для гирі понад 0 і до 18 кг) та цілу кількість повторень.');
      x.done = !x.done;
      edit().completed = false;
      if (x.done) startTimer(exerciseFor(week,day,i,session()).rest); else save();
      render();
    };
  });
  main.querySelectorAll('[data-rest]').forEach((b) => b.onclick = () => startTimer(+b.dataset.rest));
  $('#finish').onclick = () => { edit().completed = true; save(); render(); };
  if ($('#reopen')) $('#reopen').onclick = () => { edit().completed = false; save(); render(); };
}
function validSet(x) {
  return x.kg !== '' && x.reps !== '' && Number.isFinite(+x.kg) && +x.kg >= 0 && +x.kg <= 500 && Number.isInteger(+x.reps) && +x.reps >= 1 && +x.reps <= 200;
}
function suggest(i) {
  const prev = Object.entries(state.sessions).filter(([k, s]) => +k.split('-')[0] < week && +k.split('-')[1] === day && s.completed && exerciseFor(+k.split('-')[0],day,i,s).title===exerciseFor(week,day,i,session()).title).sort((a, b) => +b[0].split('-')[0] - +a[0].split('-')[0])[0];
  if (!prev) return '';
  const sets = prev[1].sets[i];
  if (!sets?.length) return '';
  const max = exerciseFor(week,day,i,session()).max;
  const same = sets.every((x) => +x.kg === +sets[0].kg);
  return `<p class="muted">Минулого разу: ${sets.map((x) => `${esc(x.kg)} кг × ${esc(x.reps)}`).join(' · ')}.${same && (!kbFor(day,i,session()) || +sets[0].kg<18) && sets.every((x) => +x.reps >= max) ? ' Якщо залишався запас 1–2 повторення, можна трохи збільшити вагу (не на 8-му тижні).' : ''}</p>`;
}
function startTimer(sec) { state.deadline = Date.now() + sec * 1000; save(); updateTimer(); }
function updateTimer() {
  const left = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
  $('#timer').hidden = !state.deadline;
  $('#clock').textContent = left ? `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}` : 'Відпочинок завершено';
}
$('#stop').onclick = () => { state.deadline = 0; save(); updateTimer(); };
function history() {
  const entries = Object.entries(state.sessions).sort((a, b) => b[1].date.localeCompare(a[1].date));
  const completed = entries.filter(([, s]) => s.completed).length;
  main.innerHTML = `
    <h1>Історія</h1>
    <div class="history-stats">
      <div class="metric"><span class="muted">Завершено</span><strong>${completed}</strong></div>
      <div class="metric"><span class="muted">Усього записів</span><strong>${entries.length}</strong></div>
      <div class="metric"><span class="muted">План</span><strong>24 сесії</strong></div>
    </div>
    ${entries.length ? entries.map(([k, s]) => { const [w, d] = k.split('-').map(Number); return `<section><h2>${esc(s.date)} · Тиждень ${w}</h2><p>${plans[d].name} · ${s.completed ? 'Завершено' : 'Чернетка'}</p><details><summary>Підходи</summary>${s.sets.map((ss, i) => `<p>${exerciseFor(w,d,i,s).title}${isDip(d,i,s)?` (дод. кг${s.bodyweight?`; власна вага ${esc(s.bodyweight)} кг`:""})`:""}: ${ss.filter((x) => x.done).map((x) => `${esc(x.kg)} кг × ${esc(x.reps)}`).join(', ') || '—'}</p>`).join('')}</details><button data-open="${k}">Відкрити</button></section>`; }).join('') : '<p class="muted">Ще немає записів.</p>'}`;
  main.querySelectorAll('[data-open]').forEach((b) => b.onclick = () => { [week, day] = b.dataset.open.split('-').map(Number); tab = 'work'; render(); });
}
function chart(series, unit) {
  const all = series.flatMap((s) => s.points);
  if (!all.length) return '<p class="muted">Додай дані, щоб побачити графік.</p>';
  let lo = Math.min(...all.map((p) => p[1])), hi = Math.max(...all.map((p) => p[1]));
  if (lo === hi) { lo -= 1; hi += 1; }
  const dates = [...new Set(all.map((p) => p[0]))].sort();
  const x = (d) => dates.length === 1 ? 170 : 40 + 260 * dates.indexOf(d) / (dates.length - 1);
  const y = (v) => 120 - 95 * (v - lo) / (hi - lo);
  return `<svg viewBox="0 0 330 150" role="img" aria-label="Графік прогресу, ${unit}">${[0,.5,1].map((t) => `<line x1="40" x2="305" y1="${y(lo + (hi - lo) * t)}" y2="${y(lo + (hi - lo) * t)}" stroke="#475566"/><text x="2" y="${y(lo + (hi - lo) * t) + 4}" font-size="10" fill="#aab7c6">${(lo + (hi - lo) * t).toFixed(1)}</text>`).join('')}${series.map((s) => `<polyline fill="none" stroke="${s.color}" stroke-width="2" points="${s.points.map((p) => `${x(p[0])},${y(p[1])}`).join(' ')}"/>${s.points.map((p) => `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4" fill="${s.color}"><title>${esc(p[0])}: ${p[1]} ${unit}</title></circle>`).join('')}`).join('')}<text x="40" y="143" fill="#aab7c6" font-size="10">${esc(dates[0])}</text>${dates.length > 1 ? `<text x="305" y="143" text-anchor="end" fill="#aab7c6" font-size="10">${esc(dates.at(-1))}</text>` : ''}</svg><div class="chart-legend">${series.map((s) => `<span style="color:${s.color}">${s.name}</span>`).join('')}</div>`;
}
function dipChart(field){const by={};for(const [k,s] of Object.entries(state.sessions)){if(!isDip(+k.split('-')[1],3,s))continue;const values=s.sets[3].filter(x=>x.done).map(x=>+x[field]);if(values.length)by[s.date]=Math.max(by[s.date]??0,...values);}return chart([{name:field==='kg'?'Додаткова вага':'Повторення',color:'#83e6aa',points:Object.entries(by).sort((a,b)=>a[0].localeCompare(b[0]))}],field==='kg'?'кг':'повт.');}
function kbChart(id,field){const by={};for(const [k,s] of Object.entries(state.sessions)){const d=+k.split('-')[1];s.sets.forEach((ss,i)=>{if(kbFor(d,i,s)!==id)return;const vals=ss.filter(x=>x.done).map(x=>+x[field]);if(vals.length)by[s.date]=Math.max(by[s.date]??0,...vals);});}return chart([{name:field==='kg'?'Вага гирі':'Повторення',color:'#83e6aa',points:Object.entries(by).sort((a,b)=>a[0].localeCompare(b[0]))}],field==='kg'?'кг':'повт.');}
function progress() {
  const ms = [...state.measurements].sort((a, b) => a.date.localeCompare(b.date));
  const series = [{ name: 'Ліва', color: '#83e6aa', points: ms.map((m) => [m.date, m.left]) }, { name: 'Права', color: '#82b9ff', points: ms.map((m) => [m.date, m.right]) }];
  main.innerHTML = `
    <h1>Прогрес</h1>
    <section><h2>Гиря · прогрес за вправою</h2><select id="kb-progress">${Object.entries(kettlebells).map(([id,e])=>`<option value="${id}">${esc(e.title)}</option>`).join('')}</select><div id="kb-charts"></div><p class="muted">Максимуми виконаних підходів за дату, окремо від гантелей.</p></section>
    <section><h2>Бруси · додаткова вага</h2>${dipChart('kg')}<h2>Бруси · повторення за підхід</h2>${dipChart('reps')}<p class="muted">Максимуми виконаних підходів за дату. Не змішуються з вузькими віджиманнями; повторення можуть зменшуватися зі збільшенням ваги.</p></section>
    <section>
      <h2>Обхват рук, см</h2>
      ${chart(series, 'см')}
      <form id="measure">
        <label>Дата<input name="date" type="date" required value="${today()}"></label>
        <div class="row"><label>Ліва, см<input name="left" type="number" min="10" max="100" step="0.1" required></label><label>Права, см<input name="right" type="number" min="10" max="100" step="0.1" required></label></div>
        <button class="primary">Зберегти вимір</button>
      </form>
      ${ms.map((m) => `<p>${esc(m.date)} · ${m.left} / ${m.right} см <button data-del="${esc(m.date)}">Видалити</button></p>`).join('')}
    </section>
    <section>
      <h2>Робоча вага, кг</h2>
      <select id="exercise">${plans.flatMap((p, d) => p.ex.map((e, i) => `<option value="${d},${i}">${e.title}</option>`)).join('')}</select>
      <div id="strength"></div>
      <p class="muted">Показує найбільшу вагу завершеного підходу за дату для вибраної вправи. Не оцінка 1ПМ.</p>
    </section>`;
  $('#measure').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const m = { date: f.get('date'), left: +f.get('left'), right: +f.get('right') };
    state.measurements = state.measurements.filter((x) => x.date !== m.date);
    state.measurements.push(m);
    save(); render();
  };
  main.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => { if (confirm('Видалити вимір?')) { state.measurements = state.measurements.filter((m) => m.date !== b.dataset.del); save(); render(); } });
  const draw = () => {
    const [d, i] = $('#exercise').value.split(',').map(Number); const by = {};
    Object.entries(state.sessions).filter(([k, s]) => +k.split('-')[1] === d && s.completed && !isDip(d,i,s) && !kbFor(d,i,s)).forEach(([, s]) => { const xs = s.sets[i].filter((x) => x.done).map((x) => +x.kg); if (xs.length) by[s.date] = Math.max(by[s.date] ?? 0, ...xs); });
    $('#strength').innerHTML = chart([{ name: 'Вага', color: '#83e6aa', points: Object.entries(by).sort((a, b) => a[0].localeCompare(b[0])) }], 'кг');
  };
  $('#exercise').onchange = draw; draw();
  const drawKb=()=>{$('#kb-charts').innerHTML=kbChart($('#kb-progress').value,'kg')+kbChart($('#kb-progress').value,'reps')};$('#kb-progress').onchange=drawKb;drawKb();
}
function validate(v) {
  if (!v || v.version !== 1 || !v.sessions || typeof v.sessions !== 'object' || Array.isArray(v.sessions) || !Array.isArray(v.measurements)) throw Error('Невірний формат');
  const date = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d));
  for (const [k, s] of Object.entries(v.sessions)) {
    if (!/^[1-8]-[0-2]$/.test(k) || !s || !date(s.date) || typeof s.completed !== 'boolean' || !Array.isArray(s.sets) || s.sets.length !== 4) throw Error('Невірне тренування');
    const [w, d] = k.split('-').map(Number);
    if(s.alternatives!==undefined&&(!s.alternatives||typeof s.alternatives!=='object'||Array.isArray(s.alternatives)||Object.entries(s.alternatives).some(([i,id])=>!kbSlots[`${d}-${i}`]?.includes(id))))throw Error('Невірна альтернатива гирі');
    if(s.variant!==undefined&&(d!==2||!['dips','pushups'].includes(s.variant)))throw Error('Невірний варіант вправи');
    if(s.bodyweight!==undefined&&(typeof s.bodyweight!=='string'||(s.bodyweight!==''&&(!Number.isFinite(+s.bodyweight)||+s.bodyweight<20||+s.bodyweight>300))))throw Error('Невірна власна вага');
    s.sets.forEach((ss, i) => { if (!Array.isArray(ss) || ss.length < 1 || ss.length > 20 || ss.some((x) => !x || typeof x.done !== 'boolean' || typeof x.kg !== 'string' || typeof x.reps !== 'string' || (x.done && (!validSet(x)||(kbFor(d,i,s)&&(+x.kg>18||+x.kg<=0)))))) throw Error('Невірні підходи'); });
    if (s.completed && !s.sets.flat().every((x) => x.done)) throw Error('Невірний статус');
  }
  if (v.measurements.some((m) => !m || !date(m.date) || ![m.left, m.right].every((x) => typeof x === 'number' && x >= 10 && x <= 100))) throw Error('Невірні виміри');
  v.deadline = 0; return v;
}
function settings() {
  main.innerHTML = `
    <h1>Дані та налаштування</h1>
    <section>
      <h2>Резервна копія</h2>
      <p>Дані зберігаються локально в IndexedDB на цьому пристрої. Експортуй файл регулярно, особливо перед видаленням застосунку або перед оновленням GitHub Pages.</p>
      <div class="inline-actions"><button class="primary" id="export">Експорт JSON</button></div>
      <label>Імпорт JSON (заміна всіх даних)<input id="import" type="file" accept=".json,application/json"></label>
      <div class="setting-note">Сумісність з базою даних збережено: версія 1.5 використовує ту саму локальну базу <strong>arm-fitness</strong> та той самий формат даних <strong>version: 1</strong>. Оновлення не повинно зламати попередні записи на тій самій адресі застосунку.</div>
    </section>
    <section>
      <h2>Що нового у v1.5</h2>
      <ul>
        <li>Шість альтернатив із гирею до 18 кг, окремі графіки.</li><li>Бруси або вузькі віджимання у п’ятницю, окремі графіки та 8-тижнева прогресія.</li><li>Гнучка кількість підходів: додавання та видалення.</li><li>19 статичних анатомічних ілюстрацій у єдиному стилі.</li>
        <li>Зображення вбудовано прямо у файли застосунку через Base64.</li>
        <li>Без папки <code>assets</code> — простіше оновлювати GitHub Pages.</li>
        <li>Збережено темний дизайн, офлайн-режим, історію, таймер і графіки.</li>
      </ul>
    </section>
    <section>
      <h2>Про програму</h2>
      <p>Середній рівень. Гантелі та лавка. Тижні 1–2: адаптація; 3–7: повний обсяг; 8: відновлення.</p>
      <p>Таймер працює в межах відкритої вебапки. Після оновлення Safari може деякий час показувати старий кеш — просто відкрий апку ще раз.</p>
    </section>
    <section><button class="danger" id="reset">Видалити всі дані</button></section>`;
  $('#export').onclick = () => {
    const u = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = u; a.download = `arm-fitness-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000);
  };
  $('#import').onchange = async (e) => {
    try {
      const f = e.target.files[0]; if (!f) return; if (f.size > 5000000) throw Error('Файл завеликий');
      const v = validate(JSON.parse(await f.text()));
      if (confirm('Замінити всі поточні дані резервною копією?')) { state = v; await save(); updateTimer(); render(); alert('Дані відновлено'); }
    } catch (err) { alert('Не вдалося імпортувати: ' + err.message); }
  };
  $('#reset').onclick = async () => { if (confirm('Видалити всі тренування і виміри? Це незворотно без копії.')) { state = fresh(); await save(); updateTimer(); render(); } };
}
function openLightbox(src, title, caption, alt) {
  $('#lightboxTitle').textContent = title || 'Перегляд'; $('#lightboxCaption').textContent = caption || '';
  const img = $('#lightboxImg'); img.src = src; img.alt = alt || title || 'Перегляд зображення';
  $('#lightbox').hidden = false; $('#lightbox').setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
}
function closeLightbox() { const box = $('#lightbox'); box.hidden = true; box.setAttribute('aria-hidden', 'true'); $('#lightboxImg').removeAttribute('src'); document.body.classList.remove('modal-open'); }
$('#closeLightbox').onclick = closeLightbox;
$('#lightbox').addEventListener('click', (e) => { if (e.target.matches('[data-close-lightbox]')) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
main.addEventListener('click', (e) => {
  const trigger = e.target.closest('.zoomable'); if (!trigger) return;
  openLightbox(trigger.dataset.src, trigger.dataset.title, trigger.dataset.caption, trigger.querySelector('img')?.alt || 'Зображення');
});
(async () => {
  try {
    db = await openDB(); state = await load(); $('#status').textContent = 'Локальна база готова';
    document.querySelectorAll('nav button').forEach((b) => b.onclick = () => { tab = b.dataset.tab; render(); });
    render(); updateTimer(); tick = setInterval(updateTimer, 500);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').then(() => { $('#status').textContent = 'Локальна база готова · офлайн-кеш активується після першого відкриття'; }).catch(() => { $('#status').textContent = 'База готова; офлайн-кеш недоступний'; });
    }
  } catch (e) {
    $('#status').textContent = 'Не вдалося відкрити локальну базу';
    main.textContent = 'Відкрий застосунок через HTTPS у Safari та дозволь локальне збереження.';
  }
})();
