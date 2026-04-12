/* ══════════════════════════════════════════
   Garden App — Plant & Grow
   ══════════════════════════════════════════ */

// ── Plant Catalog ──────────────────────────
const PLANTS = [
  // COMMON
  {
    id: 'onion', name: '양파', emoji: '🧅', rarity: 'common',
    hint: '매일 조금씩 자라는 양파. 눈물겨운 성장을 응원해요.',
    messages: ['씨앗이 땅 속에 있어요', '작은 새싹이 돋았어요', '향기가 퍼지고 있어요', '탐스럽게 자랐어요!']
  },
  {
    id: 'carrot', name: '당근', emoji: '🥕', rarity: 'common',
    hint: '땅 속에서 묵묵히 자라는 당근. 보이지 않아도 분명 커지고 있어요.',
    messages: ['씨앗을 심었어요', '연두빛 잎이 나왔어요', '통통하게 자라는 중', '완벽한 당근이에요!']
  },
  {
    id: 'lettuce', name: '상추', emoji: '🥬', rarity: 'common',
    hint: '신선하고 부드러운 상추. 곁에 있으면 기분이 좋아져요.',
    messages: ['씨앗 하나가 심겼어요', '작고 동그란 잎이 나왔어요', '잎이 넓게 펼쳐지고 있어요', '싱그럽게 자랐어요!']
  },
  {
    id: 'tomato', name: '방울토마토', emoji: '🍅', rarity: 'common',
    hint: '작지만 알차게 자라는 방울토마토. 작은 것도 충분히 빛나요.',
    messages: ['씨앗이 촉촉이 젖어있어요', '가느다란 줄기가 올라왔어요', '초록 열매가 달렸어요', '빨갛게 익었어요!']
  },
  // UNCOMMON
  {
    id: 'sunflower', name: '해바라기', emoji: '🌻', rarity: 'uncommon',
    hint: '언제나 빛을 향해 고개를 드는 해바라기. 오늘도 위를 봐요.',
    messages: ['작은 씨앗이 눈을 떴어요', '줄기가 하늘로 뻗고 있어요', '꽃봉오리가 맺혔어요', '환하게 피었어요!']
  },
  {
    id: 'lavender', name: '라벤더', emoji: '💜', rarity: 'uncommon',
    hint: '향기만으로 마음을 달래주는 라벤더. 잠깐 눈을 감고 숨을 쉬어요.',
    messages: ['씨앗이 포근히 누워있어요', '은빛 새싹이 올라왔어요', '보라 꽃대가 자라고 있어요', '달콤한 향이 퍼져요!']
  },
  {
    id: 'strawberry', name: '딸기', emoji: '🍓', rarity: 'uncommon',
    hint: '달콤하고 새콤한 딸기. 기다릴수록 더 달아지는 것들이 있어요.',
    messages: ['씨앗을 조심스럽게 심었어요', '하얀 꽃이 피었어요', '초록 열매가 조금씩 자라요', '빨갛게 익은 딸기!']
  },
  {
    id: 'rosemary', name: '로즈마리', emoji: '🌿', rarity: 'uncommon',
    hint: '기억과 사랑의 허브, 로즈마리. 여기 있다는 것, 잊지 않을게요.',
    messages: ['작고 단단한 씨앗이에요', '솔잎 같은 잎이 돋았어요', '짙은 향기를 내뿜어요', '풍성하게 자랐어요!']
  },
  // RARE
  {
    id: 'tulip', name: '튤립', emoji: '🌷', rarity: 'rare',
    hint: '완벽한 시간에만 피는 튤립. 지금 이 순간이 완벽한 시간이에요.',
    messages: ['소중한 구근이 심겼어요', '뾰족한 새싹이 솟아났어요', '꽃봉오리가 맺혔어요', '눈부시게 피었어요!']
  },
  {
    id: 'cactus', name: '선인장', emoji: '🌵', rarity: 'rare',
    hint: '가시가 있어도 꽃을 피우는 선인장. 단단한 것들은 더 오래 빛나요.',
    messages: ['씨앗이 조심스럽게 자리를 잡았어요', '초록 몸통이 통통해졌어요', '가시가 반짝이고 있어요', '마침내 꽃을 피웠어요!']
  },
  {
    id: 'moonflower', name: '달빛꽃', emoji: '🌸', rarity: 'rare',
    hint: '밤에만 피는 달빛꽃. 아무도 모르게 빛나는 것들이 있어요.',
    messages: ['신비로운 씨앗이에요', '흰 새싹이 솟아올랐어요', '달빛을 담은 봉오리가 생겼어요', '밤하늘처럼 피었어요!']
  },
  {
    id: 'fourleaf', name: '네잎클로버', emoji: '🍀', rarity: 'rare',
    hint: '행운을 담은 네잎클로버. 발견한 것만으로 이미 운이 좋은 거예요.',
    messages: ['평범해 보이는 씨앗이에요', '세잎인 것 같기도 해요...', '어? 네 번째 잎이 생겼어요!', '진짜 네잎클로버에요!']
  },
];

const SEED_TYPES = [
  { id: 'common',   emoji: '🌰', label: '일반 씨앗',   rarityPool: ['common'],             weight: 70 },
  { id: 'uncommon', emoji: '✨', label: '특별 씨앗',   rarityPool: ['common','uncommon'],  weight: 25 },
  { id: 'rare',     emoji: '💎', label: '희귀 씨앗',   rarityPool: ['uncommon','rare'],    weight: 5  },
];

const STAGES = [
  { min: 0,  label: 'Seed',    msgIdx: 0 },
  { min: 25, label: 'Sprout',  msgIdx: 1 },
  { min: 60, label: 'Growing', msgIdx: 2 },
  { min: 88, label: 'Ready',   msgIdx: 3 },
];

const EXP_GAIN = { common: 60, uncommon: 120, rare: 250 };
const LEVEL_REQ = [0, 100, 250, 450, 700, 1050, 1500, 2100, 2800, 3700, 5000];

// ── State ─────────────────────────────────
let state = {
  player: { level: 1, exp: 0, streak: 0, lastDate: null },
  current: null,        // { plantId, growth, praiseCount, waterCount, waterDate, startDate }
  garden: [],           // [{ plantId, harvestDate, praiseCount }]
  encyclopedia: {},     // { plantId: true }
  seeds: {},            // { common: N, uncommon: N, rare: N }
  pendingSeedOpen: null // seedType being opened
};

function save() {
  localStorage.setItem('garden_v2', JSON.stringify(state));
}

function load() {
  try {
    const raw = localStorage.getItem('garden_v2');
    if (raw) state = JSON.parse(raw);
  } catch(e) { /* fresh start */ }
}

// ── Helpers ────────────────────────────────
function today() { return new Date().toDateString(); }

function plantById(id) { return PLANTS.find(p => p.id === id); }

function getStage(growth) {
  for (let i = STAGES.length - 1; i >= 0; i--)
    if (growth >= STAGES[i].min) return STAGES[i];
  return STAGES[0];
}

function rollPlant(seedType) {
  const st = SEED_TYPES.find(s => s.id === seedType);
  const pool = PLANTS.filter(p => st.rarityPool.includes(p.rarity));
  return pool[Math.floor(Math.random() * pool.length)];
}

function addExp(amount) {
  state.player.exp += amount;
  while (state.player.level < LEVEL_REQ.length - 1 &&
         state.player.exp >= LEVEL_REQ[state.player.level]) {
    state.player.level++;
    setTimeout(() => showToast(`레벨 업! Lv.${state.player.level} 🎉`), 400);
  }
}

function checkStreak() {
  const t = today();
  if (state.player.lastDate === t) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (state.player.lastDate === yesterday.toDateString()) {
    state.player.streak++;
  } else {
    state.player.streak = 1;
  }
  state.player.lastDate = t;
  save();
}

// ── Toast ──────────────────────────────────
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}

// ── Tab switching ──────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('screen' + tab.charAt(0).toUpperCase() + tab.slice(1)).classList.add('active');
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  if (tab === 'garden')  renderGarden();
  if (tab === 'enc')     renderEnc();
  if (tab === 'seeds')   renderSeeds();
}

// ── Grow Screen ────────────────────────────
function renderGrow() {
  const noPlant = document.getElementById('noPlant');
  const growContent = document.getElementById('growContent');

  if (!state.current) {
    noPlant.style.display = '';
    growContent.style.display = 'none';
    return;
  }
  noPlant.style.display = 'none';
  growContent.style.display = '';

  const p = plantById(state.current.plantId);
  const g = state.current.growth;
  const stage = getStage(g);

  document.getElementById('plantEmoji').textContent = p.emoji;
  document.getElementById('plantCardName').textContent = p.name;
  document.getElementById('plantMessage').textContent = p.messages[stage.msgIdx];
  document.getElementById('stageLabel').textContent = stage.label;
  document.getElementById('growPct').textContent = Math.min(g, 100);
  document.getElementById('growFill').style.width = Math.min(g, 100) + '%';
  document.getElementById('mPraise').textContent = state.current.praiseCount;
  document.getElementById('mWater').textContent = state.current.waterCount;

  const startDate = new Date(state.current.startDate);
  const diffDays = Math.floor((Date.now() - startDate) / 86400000);
  document.getElementById('mDays').textContent = diffDays;

  const waterBtn = document.getElementById('waterBtn');
  waterBtn.disabled = state.current.waterDate === today();

  const harvestBtn = document.getElementById('harvestBtn');
  harvestBtn.style.display = g >= 100 ? '' : 'none';
}

function bounce() {
  const el = document.getElementById('plantEmoji');
  el.classList.remove('bounce');
  void el.offsetWidth;
  el.classList.add('bounce');
  setTimeout(() => el.classList.remove('bounce'), 600);
}

function doPraise(txt) {
  if (!state.current) return;
  state.current.growth = Math.min(state.current.growth + 5, 100);
  state.current.praiseCount++;
  addExp(5);
  bounce();
  showToast(`+5pt — "${txt.slice(0, 10)}${txt.length > 10 ? '…' : ''}"`);
  save();
  renderGrow();
}

function doCustomPraise() {
  const v = document.getElementById('customInput').value.trim();
  if (!v) return;
  doPraise(v);
  document.getElementById('customInput').value = '';
}

function doWater() {
  if (!state.current) return;
  if (state.current.waterDate === today()) return;
  state.current.waterDate = today();
  state.current.waterCount++;
  state.current.growth = Math.min(state.current.growth + 10, 100);
  addExp(10);
  bounce();
  showToast('+10pt 💧 물을 줬어요');
  save();
  renderGrow();
}

// ── Harvest ────────────────────────────────
function harvest() {
  if (!state.current || state.current.growth < 100) return;
  const p = plantById(state.current.plantId);
  const exp = EXP_GAIN[p.rarity];

  document.getElementById('hmEmoji').textContent = p.emoji;
  document.getElementById('hmSub').textContent = `${state.current.praiseCount}번의 칭찬과 함께\n${p.name}를 수확했어요`;
  document.getElementById('hmExp').textContent = exp;
  document.getElementById('harvestModal').style.display = 'flex';
}

function confirmHarvest() {
  const p = plantById(state.current.plantId);
  const exp = EXP_GAIN[p.rarity];

  state.garden.unshift({
    plantId: state.current.plantId,
    harvestDate: today(),
    praiseCount: state.current.praiseCount
  });
  state.encyclopedia[state.current.plantId] = true;
  addExp(exp);
  state.current = null;

  document.getElementById('harvestModal').style.display = 'none';
  save();
  renderGrow();
  renderHeader();
  showToast('정원에 보관됐어요 🌾');
}

// ── Garden ─────────────────────────────────
function renderGarden() {
  const grid = document.getElementById('gardenGrid');
  const empty = document.getElementById('gardenEmpty');
  const count = document.getElementById('gardenCount');

  count.textContent = `수확한 작물 ${state.garden.length}개`;
  grid.innerHTML = '';

  if (state.garden.length === 0) {
    empty.style.display = '';
    grid.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  grid.style.display = '';

  state.garden.forEach(item => {
    const p = plantById(item.plantId);
    const d = document.createElement('div');
    d.className = `garden-item ${p.rarity}`;
    d.innerHTML = `
      <span class="gi-emoji">${p.emoji}</span>
      <span class="gi-name">${p.name}</span>
      <span class="gi-date">${item.harvestDate}</span>
    `;
    grid.appendChild(d);
  });
}

// ── Encyclopedia ────────────────────────────
function renderEnc() {
  const grid = document.getElementById('encGrid');
  const count = document.getElementById('encCount');
  grid.innerHTML = '';

  const found = Object.keys(state.encyclopedia).length;
  count.textContent = `${found} / ${PLANTS.length} 발견`;

  PLANTS.forEach(p => {
    const unlocked = !!state.encyclopedia[p.id];
    const d = document.createElement('div');
    d.className = `enc-item ${p.rarity} ${unlocked ? '' : 'locked'}`;
    d.innerHTML = `
      <span class="enc-emoji">${unlocked ? p.emoji : '❓'}</span>
      <span class="enc-name">${unlocked ? p.name : '???'}</span>
      <span class="enc-rarity ${p.rarity}">${p.rarity === 'common' ? '일반' : p.rarity === 'uncommon' ? '특별' : '희귀'}</span>
      ${unlocked ? `<span class="enc-msg">${p.hint}</span>` : ''}
    `;
    grid.appendChild(d);
  });
}

// ── Seeds ──────────────────────────────────
function renderSeeds() {
  const grid = document.getElementById('seedInventory');
  const empty = document.getElementById('seedEmpty');
  const dailyBtn = document.getElementById('dailySeedBtn');
  grid.innerHTML = '';

  dailyBtn.disabled = state.player.lastDate === today();

  const total = Object.values(state.seeds).reduce((a, b) => a + b, 0);
  if (total === 0) {
    empty.style.display = '';
    grid.style.display = 'none';
  } else {
    empty.style.display = 'none';
    grid.style.display = '';
    SEED_TYPES.forEach(st => {
      const cnt = state.seeds[st.id] || 0;
      if (cnt === 0) return;
      const d = document.createElement('div');
      d.className = 'seed-item';
      d.onclick = () => openSeed(st.id);
      d.innerHTML = `
        <span class="si-emoji">${st.emoji}</span>
        <span class="si-label">${st.label}</span>
        <span class="si-cnt">×${cnt}</span>
      `;
      grid.appendChild(d);
    });
  }

  // Seed badge
  document.getElementById('seedBadge').classList.toggle('show',
    state.player.lastDate !== today()
  );
}

function claimDaily() {
  if (state.player.lastDate === today()) return;
  checkStreak();

  // Streak bonus
  let reward = 'common';
  if (state.player.streak >= 7)  reward = 'rare';
  else if (state.player.streak >= 3) reward = 'uncommon';

  state.seeds[reward] = (state.seeds[reward] || 0) + 1;
  // Always also give a common
  if (reward !== 'common') {
    state.seeds['common'] = (state.seeds['common'] || 0) + 1;
  }

  save();
  renderSeeds();
  renderHeader();
  showToast(`씨앗을 받았어요! (${state.player.streak}일 연속 🔥)`);
}

// ── Seed Opening (Gacha) ────────────────────
let pendingPlant = null;

function openSeed(seedTypeId) {
  const cnt = state.seeds[seedTypeId] || 0;
  if (cnt === 0) return;

  state.seeds[seedTypeId]--;
  save();

  // Animate
  const modal = document.getElementById('seedModal');
  const animWrap = document.getElementById('seedAnimWrap');
  const result = document.getElementById('seedResult');
  const st = SEED_TYPES.find(s => s.id === seedTypeId);

  document.getElementById('seedAnimEmoji').textContent = st.emoji;
  animWrap.style.display = '';
  result.style.display = 'none';
  modal.style.display = 'flex';

  // Reveal after delay
  setTimeout(() => {
    pendingPlant = rollPlant(seedTypeId);
    animWrap.style.display = 'none';
    result.style.display = '';
    document.getElementById('srEmoji').textContent = pendingPlant.emoji;
    document.getElementById('srName').textContent = pendingPlant.name;
    document.getElementById('srRarity').className = `sr-rarity ${pendingPlant.rarity}`;
    document.getElementById('srRarity').textContent =
      pendingPlant.rarity === 'common' ? '일반' :
      pendingPlant.rarity === 'uncommon' ? '특별' : '희귀';
    document.getElementById('srHint').textContent = pendingPlant.hint;
  }, 1200);
}

function plantFromModal() {
  if (!pendingPlant) return;
  if (state.current) {
    // Put current one back as seed
    showToast('키우던 식물이 있어요. 먼저 수확하거나 양보해요');
    closeSeedModal();
    return;
  }
  state.current = {
    plantId: pendingPlant.id,
    growth: 0,
    praiseCount: 0,
    waterCount: 0,
    waterDate: null,
    startDate: new Date().toISOString()
  };
  pendingPlant = null;
  closeSeedModal();
  save();
  renderGrow();
  switchTab('grow');
  showToast(`${state.current ? plantById(state.current.plantId).name : ''}를 심었어요 🌱`);
}

function closeSeedModal() {
  document.getElementById('seedModal').style.display = 'none';
  pendingPlant = null;
  renderSeeds();
}

function handleOverlayClick(e, id) {
  if (e.target === e.currentTarget) {
    document.getElementById(id).style.display = 'none';
    pendingPlant = null;
    renderSeeds();
  }
}

// ── Header ─────────────────────────────────
function renderHeader() {
  document.getElementById('streakCount').textContent = state.player.streak;
  document.getElementById('playerLevel').textContent = state.player.level;
}

// ── Enter key ──────────────────────────────
document.getElementById('customInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') doCustomPraise();
});

// ── Init ───────────────────────────────────
load();
checkStreak();

// Give starter seed if brand new
if (!state.seeds.common && !state.seeds.uncommon && !state.seeds.rare && !state.current && state.garden.length === 0) {
  state.seeds.common = 2;
  state.seeds.uncommon = 1;
  save();
}

renderHeader();
renderGrow();
renderSeeds(); // for badge
