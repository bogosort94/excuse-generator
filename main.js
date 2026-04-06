let excusesData = null;
let selections = { scene: null, target: null, tone: null };
let lastExcuse = null;

async function loadData() {
  const res = await fetch('data/excuses.json');
  excusesData = await res.json();
}

function getExcuseList() {
  const { scene, target, tone } = selections;
  return excusesData[scene][target][tone];
}

function pickRandom(list, exclude) {
  if (list.length === 1) return list[0];
  const pool = list.filter(item => item !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

function showResult(excuse) {
  const result = document.getElementById('result');
  const excuseText = document.getElementById('excuse-text');
  result.classList.remove('hidden');
  excuseText.textContent = excuse;
  lastExcuse = excuse;
}

function updateGenerateBtn() {
  const btn = document.getElementById('generate-btn');
  const allSelected = selections.scene && selections.target && selections.tone;
  btn.disabled = !allSelected;
}

function handleOptionClick(e) {
  const btn = e.currentTarget;
  const group = btn.closest('.btn-group').dataset.group;
  const value = btn.dataset.value;

  btn.closest('.btn-group').querySelectorAll('.option-btn').forEach(b => {
    b.classList.remove('active');
  });
  btn.classList.add('active');

  selections[group] = value;
  updateGenerateBtn();
}

function handleGenerate() {
  const list = getExcuseList();
  const excuse = pickRandom(list, lastExcuse);
  showResult(excuse);
}

function handleNext() {
  const list = getExcuseList();
  const excuse = pickRandom(list, lastExcuse);
  showResult(excuse);
}

function handleCopy() {
  const copyBtn = document.getElementById('copy-btn');
  navigator.clipboard.writeText(lastExcuse).then(() => {
    copyBtn.textContent = '已复制 ✓';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.textContent = '复制';
      copyBtn.classList.remove('copied');
    }, 1500);
  });
}

document.querySelectorAll('.option-btn').forEach(btn => {
  btn.addEventListener('click', handleOptionClick);
});

document.getElementById('generate-btn').addEventListener('click', handleGenerate);
document.getElementById('next-btn').addEventListener('click', handleNext);
document.getElementById('copy-btn').addEventListener('click', handleCopy);

loadData();
