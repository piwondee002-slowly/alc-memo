/* =========================================================
   app.js — การทำงานของเว็บแคตตาล็อกเครื่องดื่ม
   ลำดับในไฟล์:
     1) ข้อมูลตัวอย่าง (DRINKS)
     2) ระบบเก็บโน้ตใน localStorage
     3) วาดรูปขวดด้วย SVG
     4) แสดงการ์ด + ค้นหา + กรอง
     5) หน้าต่างรายละเอียดและฟอร์มจดโน้ต
   ========================================================= */
'use strict';

/* ---------------------------------------------------------
   1) ข้อมูลตัวอย่าง
   แต่ละรายการคือ "object" หนึ่งตัว มี id ไม่ซ้ำกัน
   ภายหลังถ้ามี database ข้อมูลส่วนนี้จะมาจาก API แทน
   --------------------------------------------------------- */
const DRINKS = [
  { id: 'w1', type: 'วิสกี้', shape: 'spirit', color: '#c47a1e',
    name: 'ซิงเกิลมอลต์ไฮแลนด์ 12 ปี', en: 'Highland Single Malt 12', country: 'สกอตแลนด์', abv: 40,
    flavors: ['ผลไม้', 'น้ำผึ้ง', 'ไม้โอ๊ค'],
    desc: 'มอลต์นุ่มดื่มง่าย กลิ่นแอปเปิลและน้ำผึ้ง จบด้วยไม้โอ๊คบางๆ' },
  { id: 'w2', type: 'วิสกี้', shape: 'spirit', color: '#a9702a',
    name: 'ไอส์เลย์พีท 10 ปี', en: 'Islay Peated 10', country: 'สกอตแลนด์', abv: 46,
    flavors: ['ควัน', 'เค็ม', 'ไม้โอ๊ค'],
    desc: 'ควันพีทชัดเจน มีความเค็มแบบลมทะเล เหมาะกับคนชอบรสเข้ม' },
  { id: 'w3', type: 'วิสกี้', shape: 'spirit', color: '#9c4b17',
    name: 'บูร์บองข้าวโพด', en: 'Kentucky Corn Bourbon', country: 'สหรัฐอเมริกา', abv: 45,
    flavors: ['วานิลลา', 'หวาน', 'เครื่องเทศ'],
    desc: 'หวานกลมจากข้าวโพด กลิ่นวานิลลาและคาราเมลจากถังโอ๊คใหม่' },
  { id: 'r1', type: 'ไวน์แดง', shape: 'wine', color: '#6b0f2a',
    name: 'กาแบร์เนต์ โซวีญง หุบเขา', en: 'Valley Cabernet Sauvignon', country: 'ชิลี', abv: 13.5,
    flavors: ['ผลไม้', 'ขม', 'ไม้โอ๊ค'],
    desc: 'บอดี้เต็ม กลิ่นแบล็กเคอร์แรนต์ แทนนินชัด เข้ากับเนื้อย่าง' },
  { id: 'r2', type: 'ไวน์แดง', shape: 'wine', color: '#8a1e3c',
    name: 'ปิโนต์ นัวร์ เนินเขาเย็น', en: 'Cool Hills Pinot Noir', country: 'ฝรั่งเศส', abv: 12.5,
    flavors: ['ผลไม้', 'ดอกไม้', 'นุ่ม'],
    desc: 'เบาและหอม กลิ่นเชอร์รีกับกุหลาบ ดื่มเย็นเล็กน้อยได้' },
  { id: 'b1', type: 'ไวน์ขาว', shape: 'wine', color: '#c9b84f',
    name: 'โซวีญง บลอง ชายฝั่ง', en: 'Coastal Sauvignon Blanc', country: 'นิวซีแลนด์', abv: 12,
    flavors: ['เปรี้ยว', 'ผลไม้', 'สดชื่น'],
    desc: 'เปรี้ยวสดชื่น กลิ่นเสาวรสและมะนาว เหมาะกับอาหารทะเล' },
  { id: 'e1', type: 'เบียร์', shape: 'beer', color: '#e8b23a',
    name: 'ลาเกอร์ข้าวหอมมะลิ', en: 'Jasmine Rice Lager', country: 'ไทย', abv: 5,
    flavors: ['ซ่า', 'สดชื่น', 'นุ่ม'],
    desc: 'ลาเกอร์ใส ซ่าเบาๆ มีกลิ่นข้าวหอมจางๆ ดื่มเย็นจัดกับอาหารไทย' },
  { id: 'e2', type: 'เบียร์', shape: 'beer', color: '#d9822b',
    name: 'ไอพีเอฮอปส้ม', en: 'Citrus Hop IPA', country: 'สหรัฐอเมริกา', abv: 6.5,
    flavors: ['ขม', 'ผลไม้', 'ซ่า'],
    desc: 'ขมจากฮอป กลิ่นส้มและเกรปฟรุต เข้ากับของทอด' },
  { id: 'e3', type: 'เบียร์', shape: 'beer', color: '#2b1a12',
    name: 'สเตาท์ช็อกโกแลต', en: 'Chocolate Stout', country: 'ไอร์แลนด์', abv: 4.8,
    flavors: ['ช็อกโกแลต', 'ขม', 'นุ่ม'],
    desc: 'สีดำเข้ม ฟองครีม กลิ่นกาแฟคั่วและช็อกโกแลต' },
  { id: 's1', type: 'สาเก', shape: 'sake', color: '#dfe7ea',
    name: 'จุนไม ไดกินโจ', en: 'Junmai Daiginjo', country: 'ญี่ปุ่น', abv: 16,
    flavors: ['ดอกไม้', 'ผลไม้', 'นุ่ม'],
    desc: 'ขัดข้าวเหลือ 50% กลิ่นเมลอนและดอกไม้ ดื่มเย็นจะหอมชัด' },
  { id: 'g1', type: 'จิน', shape: 'spirit', color: '#4a5fc1',
    name: 'จินดอกอัญชัน', en: 'Butterfly Pea Gin', country: 'ไทย', abv: 41,
    flavors: ['ดอกไม้', 'สมุนไพร', 'เครื่องเทศ'],
    desc: 'สีน้ำเงินจากดอกอัญชัน เปลี่ยนเป็นชมพูเมื่อเติมโทนิกหรือมะนาว' },
  { id: 'm1', type: 'รัม', shape: 'spirit', color: '#7a3a12',
    name: 'รัมดำอ้อยไทย', en: 'Thai Cane Dark Rum', country: 'ไทย', abv: 40,
    flavors: ['หวาน', 'เครื่องเทศ', 'วานิลลา'],
    desc: 'กลิ่นน้ำตาลอ้อยไหม้ อบเชย และกล้วยหอม เหมาะทำค็อกเทล' },
  { id: 't1', type: 'สุราไทย', shape: 'spirit', color: '#eae2c6',
    name: 'สุราชุมชนข้าวเหนียว', en: 'Sticky Rice Spirit', country: 'ไทย', abv: 35,
    flavors: ['หวาน', 'ดอกไม้', 'นุ่ม'],
    desc: 'กลั่นจากข้าวเหนียว กลิ่นข้าวหอม รสนุ่มกว่าที่คิด' },
];

// ประเภททั้งหมด สร้างจากข้อมูลอัตโนมัติ (new Set ช่วยตัดค่าซ้ำ)
const TYPES = ['ทั้งหมด', ...new Set(DRINKS.map(d => d.type))];

// แท็กรสชาติที่ผู้ใช้เลือกติดให้แต่ละขวดได้
const FLAVOR_TAGS = ['หวาน', 'ขม', 'เปรี้ยว', 'ผลไม้', 'ดอกไม้', 'ควัน',
  'ไม้โอ๊ค', 'เครื่องเทศ', 'วานิลลา', 'น้ำผึ้ง', 'ซ่า', 'นุ่ม', 'สดชื่น'];


/* ---------------------------------------------------------
   2) ระบบเก็บโน้ตใน localStorage
   รูปแบบข้อมูล:
   {
     "w1": { "rating": 4, "tags": ["ควัน"], "note": "...", "updatedAt": "2026-..." },
     ...
   }
   ใช้ try/catch เพราะบางเบราว์เซอร์ (เช่นโหมดส่วนตัว) อาจปิด localStorage ไว้
   --------------------------------------------------------- */
const STORAGE_KEY = 'drinkNotes';

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (err) {
    return {};
  }
}

function saveNotes() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.warn('บันทึกลง localStorage ไม่ได้', err);
  }
}

let notes = loadNotes(); // โน้ตทั้งหมดของผู้ใช้


/* ---------------------------------------------------------
   3) วาดรูปขวดด้วย SVG
   ไม่ต้องใช้ไฟล์รูป: สร้างรูปจากรูปทรง (shape) และสี (color) ของแต่ละรายการ
   ถ้าอยากใช้รูปจริงภายหลัง ให้เพิ่ม field เช่น image: 'img/w1.jpg'
   แล้วเปลี่ยนฟังก์ชันนี้ให้คืน <img src="..."> แทน
   --------------------------------------------------------- */
function bottleSVG(shape, color) {
  // เส้นรอบรูปของแต่ละทรง (viewBox กว้าง 100 สูง 200)
  const paths = {
    // ขวดไวน์: คอยาว ไหล่ลาด
    wine: 'M43 8h14v52q0 14 15 26v98q0 8-8 8H36q-8 0-8-8V86q15-12 15-26z',
    // ขวดเหล้า: ไหล่ตั้ง ตัวขวดกว้าง
    spirit: 'M41 8h18v34q0 8 20 14v130q0 6-6 6H27q-6 0-6-6V56q20-6 20-14z',
    // แก้วเบียร์: ปากกว้าง ก้นแคบ
    beer: 'M20 36h60l-7 150q0 6-6 6H33q-6 0-6-6z',
    // ขวดสาเกญี่ปุ่น (โทคุริ): คอเล็ก ท้องป่อง
    sake: 'M44 12h12v16q0 6 10 18q24 28 24 78q0 68-40 68T10 124q0-50 24-78q10-12 10-18z',
  };

  // ส่วนตกแต่งเพิ่มเติมตามทรง
  let extra = '';
  if (shape === 'beer') {
    // ฟองเบียร์ด้านบน
    extra = '<path d="M16 40q0-16 14-14q4-12 20-8q16-6 22 8q14 0 12 14z" fill="#fffaf0"/>';
  } else if (shape === 'sake') {
    // ฉลากแนวตั้ง
    extra = '<rect x="38" y="90" width="24" height="56" rx="3" fill="#fffaf0"/>'
          + '<rect x="46" y="98" width="8" height="40" fill="#5a1332"/>';
  } else {
    // ฝาขวด + ฉลาก
    extra = '<rect x="' + (shape === 'wine' ? 41 : 39) + '" y="4" width="' + (shape === 'wine' ? 18 : 22) + '" height="18" rx="3" fill="#2a0a18"/>'
          + '<rect x="' + (shape === 'wine' ? 31 : 25) + '" y="112" width="' + (shape === 'wine' ? 38 : 50) + '" height="46" rx="4" fill="#fffaf0"/>'
          + '<rect x="' + (shape === 'wine' ? 31 : 25) + '" y="120" width="' + (shape === 'wine' ? 38 : 50) + '" height="6" fill="#f0b43c"/>';
  }

  // แสงสะท้อนเป็นเส้นสีขาวโปร่งแสง ทำให้ดูเป็นแก้ว
  const shine = '<path d="M' + (shape === 'beer' ? '30 50 L34 180' : '34 96 V176') + '" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>';

  return '<svg viewBox="0 0 100 200" aria-hidden="true">'
       + '<path d="' + paths[shape] + '" fill="' + color + '" stroke="rgba(0,0,0,.25)" stroke-width="2"/>'
       + shine + extra
       + '</svg>';
}

// สีพื้นหลังจางๆ ของพื้นที่รูป ผสมจากสีเครื่องดื่ม
function picBackground(color) {
  return 'background: color-mix(in srgb, ' + color + ' 16%, var(--soft))';
}


/* ---------------------------------------------------------
   4) แสดงการ์ด + ค้นหา + กรอง
   --------------------------------------------------------- */

// ป้องกันข้อความแปลกๆ กลายเป็น HTML (นิสัยที่ดี เมื่อข้อมูลมาจากผู้ใช้หรือ database)
function esc(text) {
  return String(text).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

// อ้างถึง element ต่างๆ ในหน้า HTML
const grid = document.getElementById('grid');
const chipsBox = document.getElementById('chips');
const searchInput = document.getElementById('q');
const onlyNoted = document.getElementById('onlyNoted');
const countText = document.getElementById('count');

// สถานะปัจจุบันของตัวกรอง
let currentType = 'ทั้งหมด';

// สร้างปุ่มกรองประเภท
function renderChips() {
  chipsBox.innerHTML = TYPES.map(t =>
    '<button type="button" class="chip" data-type="' + esc(t) + '" aria-pressed="' + (t === currentType) + '">' + esc(t) + '</button>'
  ).join('');
}

// ตรวจว่าเครื่องดื่มหนึ่งรายการตรงกับคำค้นหรือไม่
function matches(drink, keyword) {
  if (!keyword) return true;
  const mine = notes[drink.id] || {};
  // รวมทุกข้อความที่อยากให้ค้นเจอ ทั้งข้อมูลขวดและโน้ตของผู้ใช้
  const haystack = [
    drink.name, drink.en, drink.country, drink.type, drink.desc,
    ...drink.flavors, ...(mine.tags || []), mine.note || '',
  ].join(' ').toLowerCase();
  return haystack.includes(keyword.toLowerCase());
}

// วาดการ์ดทั้งหมดตามตัวกรองปัจจุบัน
function renderGrid() {
  const keyword = searchInput.value.trim();

  const list = DRINKS.filter(d =>
    (currentType === 'ทั้งหมด' || d.type === currentType) &&
    (!onlyNoted.checked || notes[d.id]) &&
    matches(d, keyword)
  );

  countText.textContent = 'พบ ' + list.length + ' รายการ จากทั้งหมด ' + DRINKS.length;

  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">ไม่พบเครื่องดื่มที่ตรงกับการค้นหา ลองคำอื่นดูนะ</p>';
    return;
  }

  grid.innerHTML = list.map(d => {
    const mine = notes[d.id];
    const stars = mine && mine.rating ? '★'.repeat(mine.rating) : '';
    return '<button type="button" class="card" data-id="' + d.id + '">'
      + '<div class="pic" style="' + picBackground(d.color) + '">'
      +   bottleSVG(d.shape, d.color)
      +   (mine ? '<span class="badge">มีโน้ต</span>' : '')
      + '</div>'
      + '<div class="body">'
      +   '<p class="tag">' + esc(d.type) + '</p>'
      +   '<h2>' + esc(d.name) + '</h2>'
      +   '<p class="meta">' + esc(d.country) + ' · ' + d.abv + '% · ' + esc(d.flavors.join(', ')) + '</p>'
      +   (mine ? '<p class="mine">ของฉัน <b>' + stars + '</b> ' + esc((mine.tags || []).join(', ')) + '</p>' : '')
      + '</div>'
      + '</button>';
  }).join('');
}

// แสดง JSON ของโน้ตทั้งหมดในส่วนนักพัฒนา
function renderJson() {
  document.getElementById('json').textContent = JSON.stringify(notes, null, 2);
}

// วาดทุกอย่างใหม่
function renderAll() {
  renderChips();
  renderGrid();
  renderJson();
}


/* ---------------------------------------------------------
   5) หน้าต่างรายละเอียดและฟอร์มจดโน้ต
   --------------------------------------------------------- */
const dialog = document.getElementById('detail');
const starsBox = document.getElementById('stars');
const flavorBox = document.getElementById('flavors');
const noteText = document.getElementById('noteText');
const savedAt = document.getElementById('savedAt');

// ข้อมูลชั่วคราวระหว่างแก้ไข (ยังไม่บันทึกจนกว่าจะกด "บันทึก")
let editing = { id: null, rating: 0, tags: [] };

function renderStars() {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += '<button type="button" class="star' + (i <= editing.rating ? ' on' : '') + '" data-star="' + i + '"'
          + ' role="radio" aria-checked="' + (i === editing.rating) + '" aria-label="' + i + ' ดาว">★</button>';
  }
  starsBox.innerHTML = html;
}

function renderFlavorChips() {
  flavorBox.innerHTML = FLAVOR_TAGS.map(t =>
    '<button type="button" class="chip" data-tag="' + esc(t) + '" aria-pressed="' + editing.tags.includes(t) + '">' + esc(t) + '</button>'
  ).join('');
}

// เปิดหน้าต่างของเครื่องดื่มตาม id
function openDetail(id) {
  const d = DRINKS.find(x => x.id === id);
  if (!d) return;
  const mine = notes[id] || {};

  // คัดลอกค่าเดิมมาแก้ไข (ใช้ [...array] เพื่อไม่แก้ของจริงจนกว่าจะบันทึก)
  editing = { id: id, rating: mine.rating || 0, tags: [...(mine.tags || [])] };

  document.getElementById('dPic').innerHTML = bottleSVG(d.shape, d.color);
  document.getElementById('dPic').setAttribute('style', picBackground(d.color));
  document.getElementById('dType').textContent = d.type;
  document.getElementById('dName').textContent = d.name;
  document.getElementById('dMeta').textContent = d.en + ' · ' + d.country + ' · ' + d.abv + '% แอลกอฮอล์';
  document.getElementById('dDesc').textContent = d.desc;
  noteText.value = mine.note || '';
  savedAt.textContent = mine.updatedAt
    ? 'บันทึกล่าสุด ' + new Date(mine.updatedAt).toLocaleString('th-TH')
    : '';

  renderStars();
  renderFlavorChips();
  dialog.showModal();
}


/* ---------------------------------------------------------
   ผูกเหตุการณ์ (event) กับปุ่มต่างๆ
   --------------------------------------------------------- */

// กดปุ่มประเภท
chipsBox.addEventListener('click', e => {
  const btn = e.target.closest('[data-type]');
  if (!btn) return;
  currentType = btn.dataset.type;
  renderChips();
  renderGrid();
});

// พิมพ์ค้นหา / ติ๊กแสดงเฉพาะที่มีโน้ต
searchInput.addEventListener('input', renderGrid);
onlyNoted.addEventListener('change', renderGrid);

// กดการ์ด -> เปิดรายละเอียด
grid.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (card) openDetail(card.dataset.id);
});

// กดดาว (กดดาวเดิมซ้ำ = ล้างคะแนน)
starsBox.addEventListener('click', e => {
  const btn = e.target.closest('[data-star]');
  if (!btn) return;
  const n = Number(btn.dataset.star);
  editing.rating = editing.rating === n ? 0 : n;
  renderStars();
});

// กดแท็กรสชาติ (กดอีกครั้งเพื่อเอาออก)
flavorBox.addEventListener('click', e => {
  const btn = e.target.closest('[data-tag]');
  if (!btn) return;
  const tag = btn.dataset.tag;
  if (editing.tags.includes(tag)) {
    editing.tags = editing.tags.filter(t => t !== tag);
  } else {
    editing.tags.push(tag);
  }
  renderFlavorChips();
});

// กดบันทึก
document.getElementById('noteForm').addEventListener('submit', e => {
  e.preventDefault();
  const note = noteText.value.trim();

  // ถ้าไม่ได้กรอกอะไรเลย ให้ลบโน้ตทิ้ง
  if (!editing.rating && editing.tags.length === 0 && !note) {
    delete notes[editing.id];
  } else {
    notes[editing.id] = {
      rating: editing.rating,
      tags: editing.tags,
      note: note,
      updatedAt: new Date().toISOString(), // เวลาที่บันทึก
    };
  }
  saveNotes();
  renderAll();
  dialog.close();
});

// กดลบโน้ต
document.getElementById('clearBtn').addEventListener('click', () => {
  delete notes[editing.id];
  saveNotes();
  renderAll();
  dialog.close();
});

// ปิดหน้าต่าง: ปุ่ม × หรือคลิกพื้นหลังด้านนอก
document.getElementById('closeBtn').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});

// คัดลอก JSON
document.getElementById('copyJson').addEventListener('click', e => {
  const btn = e.currentTarget;
  navigator.clipboard.writeText(JSON.stringify(notes, null, 2))
    .then(() => { btn.textContent = 'คัดลอกแล้ว'; })
    .catch(() => { btn.textContent = 'คัดลอกไม่ได้ ลองเลือกข้อความด้านล่างเอง'; });
});

// เริ่มต้น: วาดหน้าเว็บครั้งแรก
renderAll();
