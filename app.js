let G = 0, praiseCount = 0, waterCount = 0, waterDate = null;

const STAGES = [
  { min: 0,  svg: 'g-seed',   name: 'Seed',    sub: '첫 번째 말을 건네보세요' },
  { min: 20, svg: 'g-sprout', name: 'Sprout',  sub: '조금씩 자라고 있어요' },
  { min: 55, svg: 'g-onion',  name: 'Growing', sub: '무럭무럭 자라는 중이에요' },
  { min: 88, svg: 'g-full',   name: 'Ready',   sub: '다 자랐어요 — 배송 가능' },
];

function getStage() {
  for (let i = STAGES.length - 1; i >= 0; i--)
    if (G >= STAGES[i].min) return STAGES[i];
  return STAGES[0];
}

function ui() {
  const s = getStage();
  const g = Math.min(G, 100);
  document.getElementById('gfill').style.width = g + '%';
  document.getElementById('pct').textContent = g;
  document.getElementById('stageName').textContent = s.name;
  document.getElementById('stageSub').textContent = s.sub;
  document.getElementById('sPraise').textContent = praiseCount;
  document.getElementById('sWater').textContent = waterCount;
  document.getElementById('sGrow').textContent = g;
  ['g-seed', 'g-sprout', 'g-onion', 'g-full'].forEach(id => {
    document.getElementById(id).style.display = 'none';
  });
  document.getElementById(s.svg).style.display = '';
  document.getElementById('completeBanner').classList.toggle('show', g >= 100);
  document.getElementById('ptotal').textContent = praiseCount;
  document.getElementById('wbtn').disabled = waterDate === new Date().toDateString();
}

function bounce() {
  const s = document.getElementById('onionSvg');
  s.style.transform = 'scale(1.12) translateY(-4px)';
  setTimeout(() => s.style.transform = '', 350);
}

function showToast(m) {
  const t = document.getElementById('toast');
  t.textContent = m;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

function addFeed(txt) {
  const t = new Date();
  const time = t.getHours().toString().padStart(2, '0') + ':' + t.getMinutes().toString().padStart(2, '0');
  const f = document.getElementById('feed');
  const el = document.createElement('div');
  el.className = 'fitem';
  el.innerHTML = `<span class="ftext">— ${txt}</span><span class="ftime">${time}</span>`;
  f.prepend(el);
}

function praise(txt) {
  G = Math.min(G + 5, 100);
  praiseCount++;
  addFeed(txt);
  bounce();
  showToast('+5pt');
  ui();
}

function customPraise() {
  const v = document.getElementById('ci').value.trim();
  if (!v) return;
  praise(v);
  document.getElementById('ci').value = '';
}

function water() {
  const today = new Date().toDateString();
  if (waterDate === today) return;
  waterDate = today;
  waterCount++;
  G = Math.min(G + 10, 100);
  addFeed('물을 줬어요');
  bounce();
  showToast('+10pt');
  ui();
}

function ship() {
  showToast('배송 신청으로 이동합니다');
}

document.getElementById('ci').addEventListener('keydown', e => {
  if (e.key === 'Enter') customPraise();
});

G = 3;
ui();
