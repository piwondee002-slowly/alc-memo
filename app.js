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
   1) ข้อมูลเครื่องดื่ม (เริ่มต้นจากรูปถ่ายของคุณเอง)
   - image: ไฟล์รูปในโฟลเดอร์ img/
   - abv: ปริมาณแอลกอฮอล์ (%) ใส่เฉพาะที่เห็นบนฉลาก ถ้าไม่รู้ให้เป็น null
   - country / flavors / desc: ปล่อยว่างไว้ก่อน เดี๋ยวเติมรายละเอียดเพิ่มทีหลังได้
   ภายหลังถ้ามี database ข้อมูลส่วนนี้จะมาจาก API แทน
   --------------------------------------------------------- */
const DRINKS = [
  { id: 's01', image: 'img/s01.jpg', type: 'เบียร์', name: 'Sapporo (draft ที่บาร์)', orig: 'サッポロ', country: 'ญี่ปุ่น', abv: null, flavors: [], desc: '' },
  { id: 's14', image: 'img/s14.jpg', type: 'เบียร์', name: 'Sapporo (draft ที่อิซากายะ)', orig: 'サッポロ', country: 'ญี่ปุ่น', abv: null, flavors: [], desc: '' },
  { id: 's17', image: 'img/s17.jpg', type: 'เบียร์', name: 'Asahi Super Dry Dry Crystal', orig: 'スーパードライ ドライクリスタル', country: 'ญี่ปุ่น', abv: 3.5, flavors: [], desc: '' },
  { id: 's10', image: 'img/s10.jpg', type: 'เบียร์', name: 'Suntory The Brew', orig: 'ザ・ブリュー 厳選麦芽', country: 'ญี่ปุ่น', abv: 5, flavors: [], desc: '' },
  { id: 's05', image: 'img/s05.jpg', type: 'เบียร์', name: 'Fuji Sakura Heights Beer Weizen', orig: '富士桜高原麦酒 ヴァイツェン', country: 'ญี่ปุ่น', abv: null, flavors: [], desc: '' },
  { id: 's13', image: 'img/s13.jpg', type: 'เบียร์', name: 'Otaru Bakusyu Pilsner (ออร์แกนิก)', orig: '小樽麦酒 ピルスナー', country: 'ญี่ปุ่น', abv: null, flavors: [], desc: '' },
  { id: 's19', image: 'img/s19.jpg', type: 'เบียร์', name: 'Kyoto Mugimi มัทฉะ (Kizakura)', orig: '京都麦味 抹茶', country: 'ญี่ปุ่น', abv: null, flavors: [], desc: '' },
  { id: 's03', image: 'img/s03.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Asahi เลมอนซาวเออร์ Original', orig: '未来のレモンサワー', country: 'ญี่ปุ่น', abv: 5, flavors: [], desc: '' },
  { id: 's04', image: 'img/s04.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Asahi Zeitaku Shibori Premium ลิ้นจี่', orig: '贅沢搾りプレミアム ライチ', country: 'ญี่ปุ่น', abv: 4, flavors: [], desc: '' },
  { id: 's06', image: 'img/s06.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Suntory -196 ชูไฮสตรอว์เบอร์รีฤดูใบไม้ผลิ', orig: '春のいちごチューハイ', country: 'ญี่ปุ่น', abv: 5, flavors: [], desc: '' },
  { id: 's07', image: 'img/s07.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Suntory -196 ชูไฮพีชขาวฤดูใบไม้ผลิ', orig: '春の白桃チューハイ', country: 'ญี่ปุ่น', abv: null, flavors: [], desc: '' },
  { id: 's08', image: 'img/s08.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Horoyoi สตรอว์เบอร์รี & วานิลลา', orig: 'ほろよい ストロベリー＆バニラ', country: 'ญี่ปุ่น', abv: 3, flavors: [], desc: '' },
  { id: 's11', image: 'img/s11.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Horoyoi พีช & แพร์', orig: 'ほろよい 桃と洋梨', country: 'ญี่ปุ่น', abv: 3, flavors: [], desc: '' },
  { id: 's16', image: 'img/s16.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Horoyoi Winter Berry', orig: 'ほろよい ウィンターベリー', country: 'ญี่ปุ่น', abv: 3, flavors: [], desc: '' },
  { id: 's15', image: 'img/s15.jpg', type: 'ชูไฮ / ซาวเออร์', name: 'Fujiya Nectar Sour พีชขาว', orig: '不二家ネクターサワー', country: 'ญี่ปุ่น', abv: 3, flavors: [], desc: '' },
  { id: 's02', image: 'img/s02.jpg', type: 'เหล้าบ๊วย', name: 'Choya เหล้าบ๊วย ขวดเล็ก 50 ml', orig: 'チョーヤ 本格梅酒', country: 'ญี่ปุ่น', abv: 14, flavors: [], desc: '' },
  { id: 's18', image: 'img/s18.jpg', type: 'เหล้าบ๊วย', name: 'Choya Honkaku Ume-wari Sour', orig: 'チョーヤの本格梅割りサワー', country: 'ญี่ปุ่น', abv: 5, flavors: [], desc: '' },
  { id: 's20', image: 'img/s20.jpg', type: 'เหล้าบ๊วย', name: 'The Choya เหล้าบ๊วยโซดา (บ่ม 1 ปี)', orig: '熟成一年 本格梅酒ソーダ', country: 'ญี่ปุ่น', abv: 5, flavors: [], desc: '' },
  { id: 's09', image: 'img/s09.jpg', type: 'ไซเดอร์ / มี้ด', name: 'Nikka Hirosaki Cidery Rosé', orig: '弘前生シードル ROSÉ', country: 'ญี่ปุ่น', abv: null, flavors: [], desc: '' },
  { id: 's12', image: 'img/s12.jpg', type: 'ไซเดอร์ / มี้ด', name: 'Kyoho Honey Mead (Cold Cat Brewing)', orig: '', country: '', abv: 4.5, flavors: [], desc: '' },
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
   3) รูปภาพ
   ใช้รูปถ่ายจริงจากโฟลเดอร์ img/ (ฟิลด์ image ของแต่ละรายการ)
   ถ้ารายการไหนยังไม่มีรูป จะแสดงกรอบว่างพร้อมตัวอักษรแรกของชื่อแทน
   อยากเพิ่มรูป: ใส่ไฟล์ใน img/ แล้วเพิ่ม image: 'img/ชื่อไฟล์.jpg' ในรายการ
   --------------------------------------------------------- */
function pictureHTML(d) {
  if (d.image) {
    // loading="lazy" ให้เบราว์เซอร์โหลดรูปเมื่อเลื่อนมาถึง หน้าเว็บจะเปิดเร็วขึ้น
    return '<img src="' + esc(d.image) + '" alt="' + esc(d.name) + '" loading="lazy">';
  }
  return '<span class="noimg">' + esc(d.name.charAt(0)) + '</span>';
}

// บรรทัด ABV ใต้ชื่อ (ถ้ายังไม่ทราบจะแสดงเป็นสีจาง)
function abvHTML(d) {
  const has = d.abv !== null && d.abv !== undefined;
  return '<p class="abv' + (has ? '' : ' none') + '">ABV ' + (has ? d.abv + '%' : 'ไม่ระบุ') + '</p>';
}

// บรรทัดรองใต้ ABV: ประเทศ · รสชาติ (ไม่ซ้ำกับ ABV)
function extraLine(d) {
  const parts = [];
  if (d.country) parts.push(d.country);
  if (d.flavors && d.flavors.length) parts.push(d.flavors.join(', '));
  return parts.join(' · ');
}

// ข้อความบรรทัดรอง: ใส่เฉพาะข้อมูลที่มี (ประเทศ · %แอลกอฮอล์ · รสชาติ)
function metaLine(d) {
  const parts = [];
  if (d.country) parts.push(d.country);
  if (d.abv !== null && d.abv !== undefined) parts.push(d.abv + '%');
  if (d.flavors && d.flavors.length) parts.push(d.flavors.join(', '));
  return parts.join(' · ');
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
    drink.name, drink.orig, drink.country, drink.type, drink.desc,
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
      + '<div class="pic">'
      +   pictureHTML(d)
      +   (mine ? '<span class="badge">มีโน้ต</span>' : '')
      + '</div>'
      + '<div class="body">'
      +   '<p class="tag">' + esc(d.type) + '</p>'
      +   '<h2>' + esc(d.name) + '</h2>'
      +   abvHTML(d)
      +   (extraLine(d) ? '<p class="meta">' + esc(extraLine(d)) + '</p>' : '')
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

  document.getElementById('dPic').innerHTML = pictureHTML(d);
  document.getElementById('dType').textContent = d.type;
  document.getElementById('dName').textContent = d.name;
  document.getElementById('dMeta').textContent = [d.orig, 'ABV ' + (d.abv !== null && d.abv !== undefined ? d.abv + '%' : 'ไม่ระบุ'), extraLine(d)].filter(Boolean).join(' · ');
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

/* ---------------------------------------------------------
   6) ตัวปรับมุมมอง: ขนาดการ์ด + วิธีแสดงรูป (จำค่าใน localStorage)
   --------------------------------------------------------- */
const VIEW_KEY = 'drinkView';
let view = { size: '200', fit: 'contain' };
try { view = Object.assign(view, JSON.parse(localStorage.getItem(VIEW_KEY)) || {}); } catch (err) {}

function applyView() {
  grid.style.setProperty('--card-w', view.size + 'px');
  grid.style.setProperty('--fit', view.fit);
  document.querySelectorAll('#view [data-size]').forEach(b => b.setAttribute('aria-pressed', b.dataset.size === view.size));
  document.querySelectorAll('#view [data-fit]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fit === view.fit));
}

document.getElementById('view').addEventListener('click', e => {
  const b = e.target.closest('.seg');
  if (!b) return;
  if (b.dataset.size) view.size = b.dataset.size;
  if (b.dataset.fit) view.fit = b.dataset.fit;
  try { localStorage.setItem(VIEW_KEY, JSON.stringify(view)); } catch (err) {}
  applyView();
});

// เริ่มต้น: วาดหน้าเว็บครั้งแรก
applyView();
renderAll();
