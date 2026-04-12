/* ═══════════════════════════════════════
   Garden App v3 — Full Economy Edition
   키우기 → 수확 → 요리 → 판매 → 정원 꾸미기
   ═══════════════════════════════════════ */

// ── PLANTS ────────────────────────────────
const PLANTS = [
  { id: 'onion',      name: '양파',       emoji: '🧅', rarity: 'common',
    hint: '매일 조금씩 자라는 양파. 눈물겨운 성장을 응원해요.',
    messages: ['씨앗이 땅 속에 있어요', '작은 새싹이 돋았어요', '향기가 퍼지고 있어요', '탐스럽게 자랐어요!'] },
  { id: 'carrot',     name: '당근',       emoji: '🥕', rarity: 'common',
    hint: '땅 속에서 묵묵히 자라는 당근. 보이지 않아도 분명 커지고 있어요.',
    messages: ['씨앗을 심었어요', '연두빛 잎이 나왔어요', '통통하게 자라는 중', '완벽한 당근이에요!'] },
  { id: 'lettuce',    name: '상추',       emoji: '🥬', rarity: 'common',
    hint: '신선하고 부드러운 상추. 곁에 있으면 기분이 좋아져요.',
    messages: ['씨앗 하나가 심겼어요', '작고 동그란 잎이 나왔어요', '잎이 넓게 펼쳐지고 있어요', '싱그럽게 자랐어요!'] },
  { id: 'tomato',     name: '방울토마토', emoji: '🍅', rarity: 'common',
    hint: '작지만 알차게 자라는 방울토마토. 작은 것도 충분히 빛나요.',
    messages: ['씨앗이 촉촉이 젖어있어요', '가느다란 줄기가 올라왔어요', '초록 열매가 달렸어요', '빨갛게 익었어요!'] },
  { id: 'sunflower',  name: '해바라기',   emoji: '🌻', rarity: 'uncommon',
    hint: '언제나 빛을 향해 고개를 드는 해바라기. 오늘도 위를 봐요.',
    messages: ['작은 씨앗이 눈을 떴어요', '줄기가 하늘로 뻗고 있어요', '꽃봉오리가 맺혔어요', '환하게 피었어요!'] },
  { id: 'lavender',   name: '라벤더',     emoji: '💜', rarity: 'uncommon',
    hint: '향기만으로 마음을 달래주는 라벤더. 잠깐 눈을 감고 숨을 쉬어요.',
    messages: ['씨앗이 포근히 누워있어요', '은빛 새싹이 올라왔어요', '보라 꽃대가 자라고 있어요', '달콤한 향이 퍼져요!'] },
  { id: 'strawberry', name: '딸기',       emoji: '🍓', rarity: 'uncommon',
    hint: '달콤하고 새콤한 딸기. 기다릴수록 더 달아지는 것들이 있어요.',
    messages: ['씨앗을 조심스럽게 심었어요', '하얀 꽃이 피었어요', '초록 열매가 조금씩 자라요', '빨갛게 익은 딸기!'] },
  { id: 'rosemary',   name: '로즈마리',   emoji: '🌿', rarity: 'uncommon',
    hint: '기억과 사랑의 허브, 로즈마리. 여기 있다는 것, 잊지 않을게요.',
    messages: ['작고 단단한 씨앗이에요', '솔잎 같은 잎이 돋았어요', '짙은 향기를 내뿜어요', '풍성하게 자랐어요!'] },
  { id: 'tulip',      name: '튤립',       emoji: '🌷', rarity: 'rare',
    hint: '완벽한 시간에만 피는 튤립. 지금 이 순간이 완벽한 시간이에요.',
    messages: ['소중한 구근이 심겼어요', '뾰족한 새싹이 솟아났어요', '꽃봉오리가 맺혔어요', '눈부시게 피었어요!'] },
  { id: 'cactus',     name: '선인장',     emoji: '🌵', rarity: 'rare',
    hint: '가시가 있어도 꽃을 피우는 선인장. 단단한 것들은 더 오래 빛나요.',
    messages: ['씨앗이 조심스럽게 자리잡았어요', '초록 몸통이 통통해졌어요', '가시가 반짝이고 있어요', '마침내 꽃을 피웠어요!'] },
  { id: 'moonflower', name: '달빛꽃',     emoji: '🌸', rarity: 'rare',
    hint: '밤에만 피는 달빛꽃. 아무도 모르게 빛나는 것들이 있어요.',
    messages: ['신비로운 씨앗이에요', '흰 새싹이 솟아올랐어요', '달빛을 담은 봉오리가 생겼어요', '밤하늘처럼 피었어요!'] },
  { id: 'fourleaf',   name: '네잎클로버', emoji: '🍀', rarity: 'rare',
    hint: '행운을 담은 네잎클로버. 발견한 것만으로 이미 운이 좋은 거예요.',
    messages: ['평범해 보이는 씨앗이에요', '세잎인 것 같기도 해요...', '어? 네 번째 잎이 생겼어요!', '진짜 네잎클로버에요!'] },
];

// ── RECIPES ───────────────────────────────
const RECIPES = [
  { id: 'veggie_soup',    name: '야채수프',       emoji: '🍲', ingredients: ['onion','carrot'],          price: 80,  hint: '든든하고 따뜻한 야채수프예요' },
  { id: 'fresh_salad',    name: '신선 샐러드',     emoji: '🥗', ingredients: ['tomato','lettuce'],        price: 70,  hint: '상큼하고 건강한 샐러드예요' },
  { id: 'tomato_juice',   name: '토마토 당근주스', emoji: '🥤', ingredients: ['tomato','carrot'],         price: 90,  hint: '건강을 담은 비타민 주스예요' },
  { id: 'herb_roast',     name: '로즈마리 양파구이',emoji: '🍽️', ingredients: ['onion','rosemary'],       price: 150, hint: '향긋하고 달콤한 요리예요' },
  { id: 'strawberry_jam', name: '딸기잼',          emoji: '🍯', ingredients: ['strawberry','strawberry'], price: 180, hint: '달콤한 수제 딸기잼이에요' },
  { id: 'lavender_tea',   name: '라벤더 허브티',   emoji: '🫖', ingredients: ['lavender','rosemary'],     price: 220, hint: '마음을 달래주는 허브티예요' },
  { id: 'cactus_juice',   name: '선인장 주스',     emoji: '🌵', ingredients: ['cactus'],                  price: 200, hint: '희귀하고 신비로운 주스예요' },
  { id: 'sunflower_oil',  name: '해바라기씨 오일', emoji: '✨', ingredients: ['sunflower','sunflower'],   price: 280, hint: '귀한 해바라기씨 오일이에요' },
  { id: 'berry_lavender', name: '라벤더 딸기잼',   emoji: '💜', ingredients: ['strawberry','lavender'],   price: 260, hint: '보라빛 특별한 잼이에요' },
  { id: 'lucky_salad',    name: '행운 샐러드',     emoji: '🍀', ingredients: ['fourleaf','lettuce'],      price: 380, hint: '행운이 가득한 특별한 요리예요' },
];

// ── DECORATIONS ───────────────────────────
const DECOS = [
  { id: 'fence',    name: '나무 울타리', emoji: '🪵', price: 50  },
  { id: 'pot',      name: '화분',        emoji: '🪴', price: 40  },
  { id: 'butterfly',name: '나비',        emoji: '🦋', price: 60  },
  { id: 'bench',    name: '벤치',        emoji: '🪑', price: 90  },
  { id: 'stone',    name: '돌멩이',      emoji: '🪨', price: 30  },
  { id: 'fountain', name: '분수',        emoji: '⛲', price: 150 },
  { id: 'rainbow',  name: '무지개',      emoji: '🌈', price: 300 },
  { id: 'lantern',  name: '정원등',      emoji: '🏮', price: 120 },
  { id: 'mushroom', name: '버섯',        emoji: '🍄', price: 35  },
  { id: 'snail',    name: '달팽이',      emoji: '🐌', price: 45  },
  { id: 'frog',     name: '개구리',      emoji: '🐸', price: 55  },
  { id: 'bee',      name: '꿀벌',        emoji: '🐝', price: 70  },
];

// ── SEEDS ─────────────────────────────────
const SEED_TYPES = [
  { id: 'common',   emoji: '🌰', label: '일반 씨앗',  desc: '일반 작물이 나와요',             price: 30,  rarityPool: ['common'] },
  { id: 'uncommon', emoji: '✨', label: '특별 씨앗',  desc: '특별한 작물이 나올 수 있어요',    price: 80,  rarityPool: ['common','uncommon'] },
  { id: 'rare',     emoji: '💎', label: '희귀 씨앗',  desc: '희귀 작물이 나올 수 있어요',      price: 200, rarityPool: ['uncommon','rare'] },
];

// ── CONSTANTS ─────────────────────────────
const SELL_PRICES = { common: 20, uncommon: 50, rare: 100 };
const EXP_GAIN    = { common: 30, uncommon: 80, rare: 200 };
const STAGES = [
  { min: 0,  label: 'Seed',    msgIdx: 0 },
  { min: 25, label: 'Sprout',  msgIdx: 1 },
  { min: 60, label: 'Growing', msgIdx: 2 },
  { min: 88, label: 'Ready',   msgIdx: 3 },
];
const EXP_REQ = [0, 100, 250, 450, 700, 1050, 1500, 2100, 2800, 3700, 5000];

// ── STATE ─────────────────────────────────
let state = {
  player:      { level: 1, exp: 0, streak: 0, lastClaim: null },
  coins:       50,
  current:     null,
  inventory:   [],        // [{uid, type:'plant'|'dish', plantId?, recipeId?, date}]
  decoOwned:   {},        // {decoId: true}
  gardenSlots: Array(12).fill(null),  // each null or slot object
  encyclopedia:{},        // {plantId: true}
  seeds:       {},        // {common:N, uncommon:N, rare:N}
};

// ── RUNTIME ───────────────────────────────
let editMode       = false;
let pendingPlant   = null;   // plant revealed from seed gacha
let pendingSlot    = null;   // garden slot index being filled
let pendingHarvest = null;   // {plant, sellPrice, exp}
let pendingCook    = null;   // {recipe} - result of cooking
let invFilter      = 'all';

// ── PERSISTENCE ───────────────────────────
function save() {
  localStorage.setItem('garden_v3', JSON.stringify(state));
}
function load() {
  try {
    const raw = localStorage.getItem('garden_v3');
    if (!raw) return;
    const s = JSON.parse(raw);
    Object.assign(state, s);
    if (!Array.isArray(state.gardenSlots)) state.gardenSlots = Array(12).fill(null);
    while (state.gardenSlots.length < 12) state.gardenSlots.push(null);
  } catch(e) { /* fresh start */ }
}

// ── HELPERS ───────────────────────────────
function today()        { return new Date().toDateString(); }
function uid()          { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
function plantById(id)  { return PLANTS.find(p => p.id === id); }
function recipeById(id) { return RECIPES.find(r => r.id === id); }
function decoById(id)   { return DECOS.find(d => d.id === id); }

function getStage(g) {
  for (let i = STAGES.length - 1; i >= 0; i--)
    if (g >= STAGES[i].min) return STAGES[i];
  return STAGES[0];
}

function rollPlant(seedTypeId) {
  const st = SEED_TYPES.find(s => s.id === seedTypeId);
  const pool = PLANTS.filter(p => st.rarityPool.includes(p.rarity));
  return pool[Math.floor(Math.random() * pool.length)];
}

function addExp(n) {
  state.player.exp += n;
  while (state.player.level < EXP_REQ.length - 1 &&
         state.player.exp >= EXP_REQ[state.player.level]) {
    state.player.level++;
    setTimeout(() => showToast(`🎉 레벨 업! Lv.${state.player.level}`), 400);
  }
  renderHeader();
}

function addCoins(n) {
  state.coins = Math.max(0, state.coins + n);
  renderHeader();
  const el = document.getElementById('shopCoins');
  if (el) el.textContent = state.coins;
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function getSellPrice(item) {
  if (item.type === 'plant') return SELL_PRICES[plantById(item.plantId).rarity];
  if (item.type === 'dish')  return recipeById(item.recipeId).price;
  return 0;
}

function handleOverlayClick(e, id) {
  if (e.target === e.currentTarget)
    document.getElementById(id).style.display = 'none';
}

// ── HEADER ────────────────────────────────
function renderHeader() {
  document.getElementById('coinCount').textContent  = state.coins;
  document.getElementById('streakCount').textContent = state.player.streak;
  document.getElementById('playerLevel').textContent = state.player.level;
}

// ── TAB SWITCHING ─────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const id = 'screen' + tab.charAt(0).toUpperCase() + tab.slice(1);
  document.getElementById(id).classList.add('active');
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

  if (tab === 'inventory') renderInventory();
  if (tab === 'kitchen')   renderKitchen();
  if (tab === 'garden')    renderGarden();
  if (tab === 'shop')      renderShop();
}

// ── GROW ──────────────────────────────────
function renderGrow() {
  const noPlant    = document.getElementById('noPlant');
  const growContent = document.getElementById('growContent');

  if (!state.current) {
    noPlant.style.display = '';
    growContent.style.display = 'none';
    return;
  }
  noPlant.style.display = 'none';
  growContent.style.display = '';

  const p     = plantById(state.current.plantId);
  const g     = state.current.growth;
  const stage = getStage(g);

  document.getElementById('plantEmoji').textContent   = p.emoji;
  document.getElementById('plantCardName').textContent = p.name;
  document.getElementById('plantMessage').textContent  = p.messages[stage.msgIdx];
  document.getElementById('stageLabel').textContent    = stage.label;
  document.getElementById('growPct').textContent       = Math.min(g, 100);
  document.getElementById('growFill').style.width      = Math.min(g, 100) + '%';
  document.getElementById('mPraise').textContent       = state.current.praiseCount;
  document.getElementById('mWater').textContent        = state.current.waterCount;

  const days = Math.floor((Date.now() - new Date(state.current.startDate)) / 86400000);
  document.getElementById('mDays').textContent = days;

  document.getElementById('waterBtn').disabled        = state.current.waterDate === today();
  document.getElementById('harvestBtn').style.display = g >= 100 ? '' : 'none';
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
  addExp(3);
  bounce();
  showToast(`+5pt ✨ "${txt.slice(0, 12)}${txt.length > 12 ? '…' : ''}"`);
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
  if (!state.current || state.current.waterDate === today()) return;
  state.current.waterDate = today();
  state.current.waterCount++;
  state.current.growth = Math.min(state.current.growth + 10, 100);
  addExp(5);
  bounce();
  showToast('+10pt 💧 물을 줬어요');
  save();
  renderGrow();
}

function harvest() {
  if (!state.current || state.current.growth < 100) return;
  const p        = plantById(state.current.plantId);
  const sellPrice = SELL_PRICES[p.rarity];
  const exp       = EXP_GAIN[p.rarity];

  pendingHarvest = { plant: p, sellPrice, exp };

  document.getElementById('hmEmoji').textContent   = p.emoji;
  document.getElementById('hmSub').textContent     = `${state.current.praiseCount}번의 칭찬과 함께\n${p.name}를 키웠어요`;
  document.getElementById('hmPrice').textContent   = sellPrice;
  document.getElementById('hmExp').textContent     = exp;
  document.getElementById('harvestModal').style.display = 'flex';
}

function _finalizeHarvest(sell) {
  const { plant, sellPrice, exp } = pendingHarvest;

  state.encyclopedia[plant.id] = true;
  addExp(exp);

  if (sell) {
    addCoins(sellPrice);
    showToast(`🪙 +${sellPrice}코인 — ${plant.name} 판매!`);
  } else {
    state.inventory.push({ uid: uid(), type: 'plant', plantId: plant.id, date: today() });
    updateInvBadge();
    showToast(`🧺 ${plant.name} 창고에 보관됐어요`);
  }

  state.current = null;
  pendingHarvest = null;
  document.getElementById('harvestModal').style.display = 'none';
  save();
  renderGrow();
  renderHeader();
}

function sellOnHarvest()  { _finalizeHarvest(true);  }
function confirmHarvest() { _finalizeHarvest(false); }

// ── INVENTORY ─────────────────────────────
function updateInvBadge() {
  document.getElementById('invBadge').classList.toggle('show', state.inventory.length > 0);
}

function setInvFilter(f) {
  invFilter = f;
  document.querySelectorAll('.ftab').forEach(b => b.classList.toggle('active', b.dataset.filter === f));
  renderInventory();
}

function renderInventory() {
  const list  = document.getElementById('invList');
  const empty = document.getElementById('invEmpty');

  const items = invFilter === 'all' ? state.inventory :
                state.inventory.filter(i => i.type === invFilter);

  document.getElementById('invCount').textContent = `아이템 ${state.inventory.length}개`;
  list.innerHTML = '';

  if (items.length === 0) {
    empty.style.display = '';
    list.style.display  = 'none';
    return;
  }
  empty.style.display = 'none';
  list.style.display  = '';

  items.forEach(item => {
    const isPlant = item.type === 'plant';
    const info    = isPlant ? plantById(item.plantId) : recipeById(item.recipeId);
    const price   = getSellPrice(item);

    const div = document.createElement('div');
    div.className = 'inv-item';
    div.innerHTML = `
      <span class="inv-emoji">${info.emoji}</span>
      <div class="inv-info">
        <div class="inv-name">${info.name}</div>
        <div class="inv-meta">${isPlant ? `${info.rarity === 'common' ? '일반' : info.rarity === 'uncommon' ? '특별' : '희귀'} 작물` : '요리'} · ${item.date}</div>
      </div>
      <div class="inv-actions">
        <button class="inv-sell-btn" onclick="sellItem('${item.uid}')">🪙 ${price}코인</button>
        <button class="inv-place-btn" onclick="openPlaceFromInv('${item.uid}')">🏡 전시</button>
      </div>
    `;
    list.appendChild(div);
  });
  updateInvBadge();
}

function sellItem(itemUid) {
  const idx  = state.inventory.findIndex(i => i.uid === itemUid);
  if (idx === -1) return;
  const item  = state.inventory[idx];
  const price = getSellPrice(item);
  const info  = item.type === 'plant' ? plantById(item.plantId) : recipeById(item.recipeId);

  state.inventory.splice(idx, 1);
  addCoins(price);
  showToast(`🪙 +${price}코인 — ${info.name} 판매!`);
  save();
  renderInventory();
  renderHeader();
}

function openPlaceFromInv(itemUid) {
  // Find first empty slot
  const emptyIdx = state.gardenSlots.findIndex(s => s === null);
  if (emptyIdx === -1) {
    showToast('정원이 꽉 찼어요. 편집 모드에서 정리해보세요');
    return;
  }
  const item = state.inventory.find(i => i.uid === itemUid);
  if (!item) return;
  const info = item.type === 'plant' ? plantById(item.plantId) : recipeById(item.recipeId);
  const rarityClass = item.type === 'plant' ? plantById(item.plantId).rarity : 'uncommon';

  state.gardenSlots[emptyIdx] = {
    type: item.type, uid: item.uid, id: item.plantId || item.recipeId,
    emoji: info.emoji, name: info.name, rarity: rarityClass,
    plantId: item.plantId, recipeId: item.recipeId, date: item.date,
  };
  state.inventory = state.inventory.filter(i => i.uid !== itemUid);
  save();
  updateInvBadge();
  renderInventory();
  showToast(`🏡 ${info.name} 정원에 전시됐어요`);
}

// ── KITCHEN ───────────────────────────────
function getIngredientCount() {
  const cnt = {};
  state.inventory.forEach(item => {
    if (item.type === 'plant') cnt[item.plantId] = (cnt[item.plantId] || 0) + 1;
  });
  return cnt;
}

function canCook(recipe) {
  const have = getIngredientCount();
  const need = {};
  recipe.ingredients.forEach(id => { need[id] = (need[id] || 0) + 1; });
  return Object.entries(need).every(([id, n]) => (have[id] || 0) >= n);
}

function renderKitchen() {
  const list = document.getElementById('recipeList');
  list.innerHTML = '';
  const have = getIngredientCount();

  RECIPES.forEach(recipe => {
    const cookable = canCook(recipe);
    const need = {};
    recipe.ingredients.forEach(id => { need[id] = (need[id] || 0) + 1; });

    const chips = Object.entries(need).map(([pid, cnt]) => {
      const p    = plantById(pid);
      const has  = (have[pid] || 0) >= cnt;
      const label = cnt > 1 ? `${p.emoji}×${cnt}` : p.emoji;
      return `<span class="ing-chip ${has ? 'have' : 'need'}">${label} ${p.name}</span>`;
    }).join('');

    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
      <div class="recipe-top">
        <span class="recipe-dish-emoji">${recipe.emoji}</span>
        <div class="recipe-info">
          <div class="recipe-name">${recipe.name}</div>
          <div class="recipe-hint">${recipe.hint}</div>
        </div>
        <div class="recipe-price">🪙 ${recipe.price}</div>
      </div>
      <div class="recipe-bottom">
        <div class="recipe-ingredients">${chips}</div>
        <button class="recipe-cook-btn" ${cookable ? '' : 'disabled'} onclick="cook('${recipe.id}')">요리</button>
      </div>
    `;
    list.appendChild(card);
  });
}

function cook(recipeId) {
  const recipe = recipeById(recipeId);
  if (!canCook(recipe)) return;

  // Consume ingredients
  const need = {};
  recipe.ingredients.forEach(id => { need[id] = (need[id] || 0) + 1; });
  Object.entries(need).forEach(([plantId, cnt]) => {
    let removed = 0;
    state.inventory = state.inventory.filter(item => {
      if (item.type === 'plant' && item.plantId === plantId && removed < cnt) {
        removed++; return false;
      }
      return true;
    });
  });

  pendingCook = recipe;
  save();

  document.getElementById('cookEmoji').textContent = recipe.emoji;
  document.getElementById('cookName').textContent  = recipe.name;
  document.getElementById('cookDesc').textContent  = recipe.hint;
  document.getElementById('cookPrice').textContent = recipe.price;
  document.getElementById('cookModal').style.display = 'flex';
  addExp(15);
}

function sellCookedNow() {
  if (!pendingCook) return;
  addCoins(pendingCook.price);
  showToast(`🪙 +${pendingCook.price}코인 — ${pendingCook.name} 판매!`);
  pendingCook = null;
  document.getElementById('cookModal').style.display = 'none';
  save();
  renderKitchen();
}

function keepCooked() {
  if (!pendingCook) return;
  state.inventory.push({ uid: uid(), type: 'dish', recipeId: pendingCook.id, date: today() });
  showToast(`🧺 ${pendingCook.name} 창고에 보관됐어요`);
  pendingCook = null;
  document.getElementById('cookModal').style.display = 'none';
  updateInvBadge();
  save();
  renderKitchen();
}

// ── GARDEN ────────────────────────────────
function toggleEdit() {
  editMode = !editMode;
  const btn = document.getElementById('editBtn');
  btn.textContent = editMode ? '완료' : '편집';
  btn.classList.toggle('editing', editMode);
  renderGarden();
}

function renderGarden() {
  const grid    = document.getElementById('gardenGrid');
  const sub     = document.getElementById('gardenSub');
  const filled  = state.gardenSlots.filter(s => s !== null).length;
  sub.textContent = `${filled}개 전시 중`;
  grid.innerHTML  = '';

  state.gardenSlots.forEach((slot, i) => {
    const div = document.createElement('div');
    if (slot) {
      div.className = `garden-slot filled ${slot.rarity || 'deco'} ${editMode ? 'editable' : ''}`;
      div.innerHTML = `
        <span class="gs-emoji">${slot.emoji}</span>
        <span class="gs-name">${slot.name}</span>
        ${editMode ? `<button class="gs-remove" onclick="removeFromSlot(${i})">×</button>` : ''}
      `;
    } else {
      div.className = `garden-slot ${editMode ? 'editable' : ''}`;
      if (editMode) {
        div.innerHTML = `<span class="gs-add">+</span>`;
        div.onclick   = () => openPlaceModal(i);
      }
    }
    grid.appendChild(div);
  });

  renderEnc();
}

function removeFromSlot(idx) {
  const slot = state.gardenSlots[idx];
  if (!slot) return;
  if (slot.type === 'plant' || slot.type === 'dish') {
    state.inventory.push({
      uid: slot.uid, type: slot.type,
      plantId: slot.plantId, recipeId: slot.recipeId, date: slot.date,
    });
    updateInvBadge();
  }
  state.gardenSlots[idx] = null;
  save();
  renderGarden();
  showToast('정원에서 제거됐어요');
}

function openPlaceModal(slotIdx) {
  pendingSlot = slotIdx;
  const list  = document.getElementById('placeList');
  list.innerHTML = '';

  // Inventory items
  if (state.inventory.length === 0 && Object.keys(state.decoOwned).length === 0) {
    list.innerHTML = '<div style="text-align:center;color:#999;padding:24px;font-size:14px;line-height:1.6">전시할 아이템이 없어요<br>작물을 수확하거나 상점에서 데코를 구매하세요</div>';
  } else {
    state.inventory.forEach(item => {
      const info  = item.type === 'plant' ? plantById(item.plantId) : recipeById(item.recipeId);
      const label = item.type === 'plant' ? '작물' : '요리';
      const div   = document.createElement('div');
      div.className = 'place-item';
      div.innerHTML = `<span class="pi-emoji">${info.emoji}</span><span class="pi-name">${info.name}</span><span class="pi-type">${label}</span>`;
      div.onclick = () => placeInventoryItem(item);
      list.appendChild(div);
    });

    Object.keys(state.decoOwned).forEach(decoId => {
      if (!state.decoOwned[decoId]) return;
      const deco = decoById(decoId);
      if (!deco) return;
      const div  = document.createElement('div');
      div.className = 'place-item';
      div.innerHTML = `<span class="pi-emoji">${deco.emoji}</span><span class="pi-name">${deco.name}</span><span class="pi-type">데코</span>`;
      div.onclick = () => placeDecoItem(deco);
      list.appendChild(div);
    });
  }

  document.getElementById('placeModal').style.display = 'flex';
}

function placeInventoryItem(item) {
  const info  = item.type === 'plant' ? plantById(item.plantId) : recipeById(item.recipeId);
  const rarity = item.type === 'plant' ? plantById(item.plantId).rarity : 'uncommon';
  state.gardenSlots[pendingSlot] = {
    type: item.type, uid: item.uid, id: item.plantId || item.recipeId,
    emoji: info.emoji, name: info.name, rarity,
    plantId: item.plantId, recipeId: item.recipeId, date: item.date,
  };
  state.inventory = state.inventory.filter(i => i.uid !== item.uid);
  updateInvBadge();
  closePlaceModal();
  save();
  renderGarden();
  showToast(`🏡 ${info.name} 전시됐어요`);
}

function placeDecoItem(deco) {
  state.gardenSlots[pendingSlot] = { type: 'deco', id: deco.id, emoji: deco.emoji, name: deco.name, rarity: 'deco' };
  closePlaceModal();
  save();
  renderGarden();
  showToast(`✨ ${deco.name} 배치됐어요`);
}

function closePlaceModal() {
  document.getElementById('placeModal').style.display = 'none';
  pendingSlot = null;
}

function renderEnc() {
  const grid  = document.getElementById('encGrid');
  grid.innerHTML = '';
  PLANTS.forEach(p => {
    const unlocked = !!state.encyclopedia[p.id];
    const div = document.createElement('div');
    div.className = `enc-item ${p.rarity} ${unlocked ? '' : 'locked'}`;
    div.innerHTML = `
      <span class="enc-emoji">${unlocked ? p.emoji : '❓'}</span>
      <span class="enc-name">${unlocked ? p.name : '???'}</span>
      <span class="enc-rarity ${p.rarity}">${p.rarity === 'common' ? '일반' : p.rarity === 'uncommon' ? '특별' : '희귀'}</span>
    `;
    grid.appendChild(div);
  });
}

// ── SHOP ──────────────────────────────────
function renderShop() {
  document.getElementById('shopCoins').textContent = state.coins;

  // Daily button
  const dailyBtn = document.getElementById('dailyBtn');
  dailyBtn.disabled  = state.player.lastClaim === today();
  dailyBtn.textContent = state.player.lastClaim === today() ? '✅ 오늘의 씨앗을 받았어요' : '🌅 오늘의 씨앗 받기';

  // Seed badge
  document.getElementById('shopBadge').classList.toggle('show', state.player.lastClaim !== today());

  // Owned seeds
  const ownedWrap = document.getElementById('seedOwned');
  ownedWrap.innerHTML = '';
  let hasSeeds = false;
  SEED_TYPES.forEach(st => {
    const cnt = state.seeds[st.id] || 0;
    if (cnt === 0) return;
    hasSeeds = true;
    const chip = document.createElement('div');
    chip.className = 'seed-owned-chip';
    chip.onclick = () => openSeed(st.id);
    chip.innerHTML = `<span class="soc-emoji">${st.emoji}</span><div class="soc-info"><span class="soc-name">${st.label}</span><span class="soc-cnt">×${cnt} — 탭해서 개봉</span></div>`;
    ownedWrap.appendChild(chip);
  });
  if (!hasSeeds) {
    ownedWrap.innerHTML = '<span class="seed-empty-msg">보유한 씨앗이 없어요</span>';
  }

  // Seed buy list
  const buyList = document.getElementById('seedBuyList');
  buyList.innerHTML = '';
  SEED_TYPES.forEach(st => {
    const canBuy = state.coins >= st.price;
    const div = document.createElement('div');
    div.className = 'seed-buy-item';
    div.innerHTML = `
      <span class="sbi-emoji">${st.emoji}</span>
      <div class="sbi-info">
        <div class="sbi-name">${st.label}</div>
        <div class="sbi-desc">${st.desc}</div>
      </div>
      <button class="sbi-buy-btn" ${canBuy ? '' : 'disabled'} onclick="buySeed('${st.id}')">🪙 ${st.price}</button>
    `;
    buyList.appendChild(div);
  });

  // Deco grid
  const decoGrid = document.getElementById('decoGrid');
  decoGrid.innerHTML = '';
  DECOS.forEach(deco => {
    const owned = !!state.decoOwned[deco.id];
    const div = document.createElement('div');
    div.className = `deco-item ${owned ? 'owned' : ''}`;
    div.onclick   = () => buyDeco(deco.id);
    div.innerHTML = `
      <span class="di-emoji">${deco.emoji}</span>
      <span class="di-name">${deco.name}</span>
      <span class="di-price">🪙 ${deco.price}</span>
      ${owned ? '<span class="di-owned-badge">보유</span>' : ''}
    `;
    decoGrid.appendChild(div);
  });
}

function claimDaily() {
  if (state.player.lastClaim === today()) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const wasYesterday = state.player.lastClaim === yesterday.toDateString();
  state.player.streak  = wasYesterday ? state.player.streak + 1 : 1;
  state.player.lastClaim = today();

  // Streak bonus
  let seedType = 'common';
  if      (state.player.streak >= 7) seedType = 'rare';
  else if (state.player.streak >= 3) seedType = 'uncommon';

  state.seeds[seedType] = (state.seeds[seedType] || 0) + 1;
  if (seedType !== 'common') state.seeds.common = (state.seeds.common || 0) + 1;

  save();
  renderShop();
  renderHeader();
  showToast(`🌅 씨앗 획득! (${state.player.streak}일 연속 🔥)`);
}

function buySeed(typeId) {
  const st = SEED_TYPES.find(s => s.id === typeId);
  if (state.coins < st.price) return;
  addCoins(-st.price);
  state.seeds[typeId] = (state.seeds[typeId] || 0) + 1;
  save();
  renderShop();
  showToast(`${st.emoji} ${st.label} 구매!`);
}

function buyDeco(decoId) {
  const deco = decoById(decoId);
  if (state.decoOwned[decoId]) { showToast('이미 보유한 데코예요'); return; }
  if (state.coins < deco.price) { showToast('코인이 부족해요'); return; }
  addCoins(-deco.price);
  state.decoOwned[decoId] = true;
  save();
  renderShop();
  showToast(`${deco.emoji} ${deco.name} 구매!`);
}

// ── SEED GACHA ────────────────────────────
function openSeed(seedTypeId) {
  const cnt = state.seeds[seedTypeId] || 0;
  if (cnt === 0) return;
  state.seeds[seedTypeId]--;
  save();

  const st = SEED_TYPES.find(s => s.id === seedTypeId);
  document.getElementById('seedAnimEmoji').textContent = st.emoji;
  document.getElementById('seedAnimWrap').style.display = '';
  document.getElementById('seedResult').style.display = 'none';
  document.getElementById('seedModal').style.display  = 'flex';

  setTimeout(() => {
    pendingPlant = rollPlant(seedTypeId);
    document.getElementById('seedAnimWrap').style.display = 'none';
    document.getElementById('seedResult').style.display   = '';
    document.getElementById('srEmoji').textContent   = pendingPlant.emoji;
    document.getElementById('srName').textContent    = pendingPlant.name;
    const rarityEl = document.getElementById('srRarity');
    rarityEl.className = `sr-rarity ${pendingPlant.rarity}`;
    rarityEl.textContent = pendingPlant.rarity === 'common' ? '일반' : pendingPlant.rarity === 'uncommon' ? '특별' : '희귀';
    document.getElementById('srHint').textContent = pendingPlant.hint;
  }, 1400);
}

function plantFromModal() {
  if (!pendingPlant) return;
  if (state.current) {
    showToast('이미 키우는 식물이 있어요. 먼저 수확해요!');
    closeSeedModal();
    return;
  }
  state.current = {
    plantId: pendingPlant.id,
    growth: 0, praiseCount: 0, waterCount: 0,
    waterDate: null, startDate: new Date().toISOString(),
  };
  const name = pendingPlant.name;
  pendingPlant = null;
  closeSeedModal();
  save();
  renderGrow();
  switchTab('grow');
  showToast(`🌱 ${name} 심었어요!`);
}

function closeSeedModal() {
  document.getElementById('seedModal').style.display = 'none';
  pendingPlant = null;
  if (document.querySelector('[data-tab="shop"]').classList.contains('active')) renderShop();
}

// ── LOADING SCREEN ────────────────────────
function runLoading(onDone) {
  const screen  = document.getElementById('loadingScreen');
  const bar     = document.getElementById('loadingBar');
  const msg     = document.getElementById('loadingMsg');
  const msgs    = ['정원을 준비하는 중...', '씨앗을 깨우는 중...', '물을 주는 중...', '곧 만나요 🌿'];
  let step = 0;

  const steps = [
    { pct: 20,  delay: 120 },
    { pct: 50,  delay: 280 },
    { pct: 75,  delay: 200 },
    { pct: 100, delay: 250 },
  ];

  function next() {
    if (step >= steps.length) {
      setTimeout(() => {
        screen.classList.add('hide');
        setTimeout(onDone, 620);
      }, 300);
      return;
    }
    const s = steps[step];
    bar.style.width = s.pct + '%';
    msg.textContent = msgs[step] || '';
    step++;
    setTimeout(next, s.delay + 100);
  }
  next();
}

// ── INPUT ─────────────────────────────────
document.getElementById('customInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') doCustomPraise();
});

// ── INIT ──────────────────────────────────
load();

// Starter pack for new users
if (!state.seeds.common && !state.seeds.uncommon && !state.seeds.rare &&
    !state.current && state.inventory.length === 0) {
  state.seeds.common   = 2;
  state.seeds.uncommon = 1;
  state.coins          = 50;
  save();
}

runLoading(() => {
  renderHeader();
  renderGrow();
  updateInvBadge();
});
