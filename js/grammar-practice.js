import { chunkExercises } from './grammar-practice-data.js';

const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const roles = { S: '주어', V: '동사 덩어리', O: '목적어', A: '추가 설명' };
const newState = () => ({ cuts: new Set(), roles: new Map(), feedback: '', correct: false, answerVisible: false });
const states = chunkExercises.map(newState);
const root = document.querySelector('#chunk-practice');
let current = 0;

function wordsFor(exercise) { return exercise.chunks.flatMap(chunk => chunk[0].split(' ')); }
function answerCuts(exercise) {
  let position = 0;
  return exercise.chunks.slice(0, -1).map(chunk => { position += chunk[0].split(' ').length; return position - 1; });
}
function piecesFor(exercise, state) {
  const words = wordsFor(exercise), pieces = []; let start = 0;
  words.forEach((word, i) => {
    if (state.cuts.has(i) || i === words.length - 1) {
      pieces.push({ key: `${start}-${i}`, text: words.slice(start, i + 1).join(' ') });
      start = i + 1;
    }
  });
  return pieces;
}
function renderPieces() {
  root.querySelector('.chunk-pieces').innerHTML = piecesFor(chunkExercises[current], states[current]).map(piece => `
    <label class="chunk-piece"><span lang="en">${escape(piece.text)}</span>
      <select data-role="${piece.key}" aria-label="${escape(piece.text)}의 역할" >
        <option value="">역할 선택</option>${Object.entries(roles).map(([value, label]) => `<option value="${value}" ${states[current].roles.get(piece.key) === value ? 'selected' : ''}>${label}</option>`).join('')}
      </select>
    </label>`).join('');
}
function renderFeedback() {
  const state = states[current], feedback = root.querySelector('.chunk-feedback'), answer = root.querySelector('.chunk-answer');
  feedback.textContent = state.feedback; feedback.dataset.correct = String(state.correct);
  answer.hidden = !state.answerVisible;
  if (state.answerVisible) {
    const exercise = chunkExercises[current];
    answer.innerHTML = `<h4>끊는 위치와 역할 해설</h4><p class="chunk-model" lang="en">${exercise.chunks.map(chunk => escape(chunk[0])).join(' / ')}</p><dl>${exercise.chunks.map(([text, role, note]) => `<div><dt><span lang="en">${escape(text)}</span> <span class="chunk-role-name">${roles[role]}</span></dt><dd>${escape(note)}</dd></div>`).join('')}</dl>`;
  }
}
function clearFeedback() { Object.assign(states[current], { feedback: '', correct: false, answerVisible: false }); renderFeedback(); }
function render() {
  const exercise = chunkExercises[current], state = states[current], words = wordsFor(exercise);
  root.innerHTML = `
    <nav class="chunk-picker" aria-label="문장 끊기 문제 선택">${['기초', '심화'].map(level => `<div class="chunk-level-group"><span>${level}</span><div>${chunkExercises.map((item, i) => (item.level || '기초') === level ? `<button type="button" data-exercise="${i}" ${i === current ? 'aria-current="true"' : ''} aria-label="${i + 1}번 ${level} ${escape(item.title)}">${i + 1}</button>` : '').join('')}</div></div>`).join('')}</nav>
    <div class="chunk-workshop">
      <h3 id="chunk-exercise-title" tabindex="-1">${current + 1} / ${chunkExercises.length} · ${exercise.level || '기초'} · ${escape(exercise.title)}</h3>
      <p class="chunk-korean">${escape(exercise.korean)}</p>
      <p class="chunk-instruction">1. 단어 사이의 <strong>·</strong>를 눌러 끊어보세요. 다시 누르면 합쳐져요.</p>
      <div class="chunk-sentence" aria-label="문장 끊는 위치 선택">${words.map((word, i) => `<span lang="en">${escape(word)}</span>${i < words.length - 1 ? `<button type="button" class="chunk-cut" data-cut="${i}" aria-pressed="${state.cuts.has(i)}" aria-label="${escape(word)} 뒤, ${escape(words[i + 1])} 앞에서 끊기">${state.cuts.has(i) ? '/' : '·'}</button>` : ''}`).join('')}</div>
      <p class="chunk-instruction">2. 나눈 덩어리마다 역할을 골라보세요.</p><div class="chunk-pieces"></div>
      <details class="chunk-hint"><summary>힌트 보기</summary><p>${escape(exercise.hint)}</p></details>
      <div class="chunk-actions"><button type="button" data-action="check">답 확인 · 해설 보기</button><button type="button" class="secondary" data-action="answer">해설만 보기</button><button type="button" class="secondary" data-action="reset">다시 풀기</button></div>
      <p class="chunk-feedback" role="status" aria-live="polite"></p><div class="chunk-answer" hidden></div>
      <div class="chunk-pagination"><button type="button" class="secondary" data-move="-1" ${current === 0 ? 'disabled' : ''}>← 이전 문제</button><button type="button" class="secondary" data-move="1" ${current === chunkExercises.length - 1 ? 'disabled' : ''}>다음 문제 →</button></div>
    </div>`;
  renderPieces(); renderFeedback();
}
root.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button || button.disabled) return;
  if (button.dataset.exercise !== undefined || button.dataset.move !== undefined) {
    current = button.dataset.exercise !== undefined ? Number(button.dataset.exercise) : current + Number(button.dataset.move);
    current = Math.max(0, Math.min(chunkExercises.length - 1, current));
    render(); root.querySelector('h3').focus(); return;
  }
  const state = states[current], exercise = chunkExercises[current];
  if (button.dataset.cut !== undefined) {
    const cut = Number(button.dataset.cut);
    if (state.cuts.has(cut)) state.cuts.delete(cut); else state.cuts.add(cut);
    button.setAttribute('aria-pressed', String(state.cuts.has(cut))); button.textContent = state.cuts.has(cut) ? '/' : '·';
    renderPieces(); clearFeedback(); return;
  }
  if (button.dataset.action === 'reset') { states[current] = newState(); render(); root.querySelector('[data-cut]').focus(); }
  if (button.dataset.action === 'answer') { state.answerVisible = true; renderFeedback(); }
  if (button.dataset.action === 'check') {
    const expected = answerCuts(exercise), pieces = piecesFor(exercise, state);
    const cutsMatch = expected.length === state.cuts.size && expected.every(cut => state.cuts.has(cut));
    const missing = pieces.some(piece => !state.roles.get(piece.key));
    state.correct = cutsMatch && pieces.every((piece, i) => state.roles.get(piece.key) === exercise.chunks[i][1]);
    state.feedback = !cutsMatch ? '끊는 위치가 달라요. 아래 해설에서 어떤 표현을 한 덩어리로 묶는지 확인해 보세요.' : missing ? '끊는 위치는 맞았어요! 역할을 모두 골라보세요. 아래 해설도 바로 확인할 수 있어요.' : !state.correct ? '끊는 위치는 맞았어요. 아래 해설에서 각 덩어리의 역할을 확인해 보세요.' : '맞았어요! 끊는 위치와 역할을 모두 찾았어요.';
    state.answerVisible = true; renderFeedback();
  }
});
root.addEventListener('change', event => {
  if (!event.target.matches('[data-role]')) return;
  states[current].roles.set(event.target.dataset.role, event.target.value); clearFeedback();
});
render();
