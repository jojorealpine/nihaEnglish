import { grammarSections } from './grammar-data.js';
import './grammar-practice.js';

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const diagram = `
  <div class="sentence-builder" aria-label="I read a book 문장 구조">
    <a href="#subject"><span>주어 · 누가?</span><strong lang="en">I</strong><small>명사 · 대명사 · 행동 · 절</small></a>
    <span class="builder-plus" aria-hidden="true">+</span>
    <a href="#verb"><span>동사 · 무엇을 해요?</span><strong lang="en">read</strong><small>행동 · 시제 · 조동사</small></a>
    <span class="builder-plus" aria-hidden="true">+</span>
    <a href="#object"><span>목적어 · 무엇을?</span><strong lang="en">a book</strong><small>명사 · to · -ing · that절</small></a>
  </div>
  <p class="builder-translation">나는 책을 읽어요. <span>각 자리를 눌러 살펴보세요.</span></p>`;

document.querySelector('#grammar-toc').innerHTML = grammarSections.map((section, i) => `
  <a href="#${section.id}"><span>${String(i + 1).padStart(2, '0')}</span><span>${escape(section.title)}<small>${escape(section.subtitle)}</small></span></a>
`).join('') + '<a href="#practice"><span>06</span><span>문장 끊기 연습<small>주어·동사·목적어 찾기 · 20문항</small></span></a>';

document.querySelector('#grammar-lessons').innerHTML = grammarSections.map((section, i) => `
  <section class="grammar-section" id="${section.id}" aria-labelledby="title-${section.id}">
    <div class="eyebrow">Part ${String(i + 1).padStart(2, '0')}</div>
    <h2 id="title-${section.id}">${escape(section.title)}</h2>
    <p class="grammar-section-subtitle">${escape(section.subtitle)}</p>
    <p class="grammar-intro">${escape(section.intro)}</p>
    ${i === 0 ? diagram : ''}
    <nav class="grammar-group-links" aria-label="${escape(section.title)} 세부 목차">
      ${section.groups.map(group => `<a href="#${group.id}">${escape(group.title)}</a>`).join('')}
    </nav>
    ${section.groups.map(group => `
      <section class="grammar-group" id="${group.id}" aria-labelledby="title-${group.id}">
        <h3 id="title-${group.id}">${escape(group.title)}</h3>
        <p class="grammar-group-note">${escape(group.note)}</p>
        ${group.topics.map(topic => `
          <details class="grammar-topic">
            <summary>
              <span class="grammar-topic-title">${escape(topic.title)}</span>
              <span class="grammar-preview"><span lang="en">${escape(topic.preview)}</span><small>${escape(topic.korean)}</small></span>
              <span class="grammar-toggle"><span class="when-closed">펼치기</span><span class="when-open">접기</span><span class="toggle-icon" aria-hidden="true">+</span></span>
            </summary>
            <div class="grammar-topic-body">
              <p>${escape(topic.text)}</p>
              <p class="grammar-pattern">${escape(topic.pattern)}</p>
              ${topic.table ? `
                <div class="grammar-table-wrap" role="region" aria-label="${escape(topic.table.caption)}" tabindex="0">
                  <table class="grammar-table">
                    <caption>${escape(topic.table.caption)}</caption>
                    <thead><tr>${topic.table.headers.map(header => `<th scope="col">${escape(header)}</th>`).join('')}</tr></thead>
                    <tbody>${topic.table.rows.map(row => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row">${escape(cell)}</th>` : `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>` : ''}
              ${topic.examples.map((example, exampleIndex) => `
                ${exampleIndex === topic.originalExampleCount ? '<h4 class="grammar-more-examples">추가 예문 5개</h4>' : ''}
                <div class="grammar-example">
                  <p class="english" lang="en">${escape(example[0])}</p>
                  <p class="korean">${escape(example[1])}</p>
                  <p class="analysis">${escape(example[2])}</p>
                </div>`).join('')}
              <p class="grammar-tip"><strong>기억해요</strong> · ${escape(topic.tip)}</p>
            </div>
          </details>`).join('')}
      </section>`).join('')}
  </section>`).join('');

const validIds = new Set(grammarSections.flatMap(section => [section.id, ...section.groups.map(group => group.id)]));
validIds.add('practice');
const previousSteps = { 'step-1': 'sentence', 'step-2': 'subject', 'step-3': 'verb', 'step-4': 'patterns', 'step-5': 'expand', 'step-6': 'patterns', 'step-7': 'transform', 'step-8': 'conditions' };
function markCurrent(id) {
  const section = id === 'practice' ? { id: 'practice' } : grammarSections.find(section => section.id === id || section.groups.some(group => group.id === id));
  document.querySelectorAll('#grammar-toc a').forEach(link => {
    if (section && link.hash === `#${section.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
const requested = location.hash.slice(1);
const initialId = previousSteps[requested] || requested;
markCurrent(validIds.has(initialId) ? initialId : 'sentence');
window.addEventListener('hashchange', () => markCurrent(location.hash.slice(1)));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) markCurrent(entry.target.id);
  }, { rootMargin: '-5% 0px -75% 0px', threshold: 0 });
  document.querySelectorAll('.grammar-group, .grammar-section').forEach(section => observer.observe(section));
}
// 동적으로 만든 본문도 공유 링크의 위치로 이동합니다.
if (validIds.has(initialId)) document.getElementById(initialId)?.scrollIntoView();
