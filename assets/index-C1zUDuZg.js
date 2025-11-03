(function () {
  const t = document.createElement('link').relList;
  if (t && t.supports && t.supports('modulepreload')) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) c(s);
  new MutationObserver(s => {
    for (const n of s)
      if (n.type === 'childList')
        for (const i of n.addedNodes)
          i.tagName === 'LINK' && i.rel === 'modulepreload' && c(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(s) {
    const n = {};
    return (
      s.integrity && (n.integrity = s.integrity),
      s.referrerPolicy && (n.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === 'use-credentials'
        ? (n.credentials = 'include')
        : s.crossOrigin === 'anonymous'
        ? (n.credentials = 'omit')
        : (n.credentials = 'same-origin'),
      n
    );
  }
  function c(s) {
    if (s.ep) return;
    s.ep = !0;
    const n = r(s);
    fetch(s.href, n);
  }
})();
const v = document.querySelector('html'),
  p = document.getElementById('taskInput'),
  I = document.getElementById('addTaskBtn'),
  a = document.getElementById('taskList');
document.querySelector('.btn--all');
document.querySelector('.btn--active');
document.querySelector('.btn--completed');
const S = document.querySelector('.btn--clear-complete'),
  E = document.querySelector('.task-list__total-count'),
  C = document.querySelector('.btn--toggle'),
  l = document.querySelector('.toggle-icon');
document.querySelector('.header');
const q = document.querySelector('.header__image'),
  T = document.querySelector('.filters'),
  N = document.querySelectorAll('.btn--all, .btn--active, .btn--completed');
let u = 'all',
  o = [];
function k() {
  const e = b(),
    t = window.innerWidth >= 376 ? 'desktop' : 'mobile';
  q.src = `./assets//bg-${t}-${e}.jpg`;
}
window.addEventListener('resize', k);
function O(e, t) {
  localStorage.setItem('theme', JSON.stringify(e)),
    localStorage.setItem('icon', JSON.stringify(t));
}
function x() {
  l.classList.toggle('theme-dark');
  const e = l.classList.contains('theme-dark') ? 'sun' : 'moon';
  l.src = `./assets/icon-${e}.svg`;
  const t = l.classList.contains('theme-dark') ? 'dark' : 'light';
  v.setAttribute('data-theme', t), O(t, e), k();
}
C.addEventListener('click', x);
function b() {
  const e = JSON.parse(localStorage.getItem('theme')) || 'dark',
    t = JSON.parse(localStorage.getItem('icon')) || 'sun';
  return (
    (l.src = `./assets/icon-${t}.svg`),
    e === 'dark'
      ? l.classList.add('theme-dark')
      : l.classList.remove('theme-dark'),
    v.setAttribute('data-theme', e),
    e
  );
}
function g() {
  localStorage.setItem('tasks', JSON.stringify(o));
}
function m(e = 'all') {
  (a.textContent = ''),
    o
      .filter(s =>
        e === 'active' ? !s.isCompleted : e === 'completed' ? s.isCompleted : !0
      )
      .forEach(s => {
        const n = `
    <li class="${s.isCompleted ? 'task completed' : 'task'}" data-id="${
          s.id
        }" draggable="true">
        <button type="button" class="btn btn--complete-task">✔</button>
        <p class="task-description">${s.task}</p>
        <button type="button" class="btn btn--delete-task">
          <img src="./assets/icon-cross.svg"/>
        </button>
    </li>`;
        a.insertAdjacentHTML('afterbegin', n);
      });
  const r = o.length,
    c = r > 0 ? 'Items' : 'Item';
  E.textContent = `${r} ${c} left`;
}
function w() {
  const e = JSON.parse(localStorage.getItem('tasks')) || [];
  o.push(...e), (a.textContent = ''), m(o);
}
function h() {
  const e = p.value;
  e
    ? (o.push({ id: Date.now(), task: e, isCompleted: !1 }),
      g(),
      m(u),
      (p.value = ''))
    : alert('Please specify the task!');
}
I.addEventListener('click', h);
window.addEventListener('keydown', function (e) {
  document.activeElement === p && e.key === 'Enter' && h();
});
function B(e) {
  e.preventDefault();
  const t = e.target.closest('.btn--complete-task');
  if (!t) return;
  const r = t.parentElement,
    c = r.querySelector('.task-description'),
    s = Number(r.dataset.id),
    n = o.find(i => i.id === s);
  (n.isCompleted = !n.isCompleted),
    n.isCompleted
      ? c.classList.add('completed')
      : c.classList.remove('completed'),
    g(),
    m(u);
}
function $(e) {
  const t = e.target.closest('.btn--delete-task');
  if (!t) return;
  console.log(t);
  const r = t.parentElement,
    c = Number(r.dataset.id);
  (o = o.filter(s => s.id !== c)), g(), m(u);
}
a.addEventListener('click', e => B(e));
a.addEventListener('click', e => $(e));
T.addEventListener('click', function (e) {
  const t = e.target.closest('.btn');
  t &&
    ((u = t.textContent.trim().toLowerCase()),
    N.forEach(r => r.classList.remove('filter-active')),
    t.classList.add('filter-active'),
    m(u));
});
S.addEventListener('click', function () {
  (o = o.filter(e => !e.isCompleted)), g(), m(u);
});
let d = null;
a.addEventListener('dragstart', e => {
  d = e.target;
});
a.addEventListener('dragover', e => {
  e.preventDefault();
  const t = e.target.closest('.task');
  !t || t === d || t.classList.add('drag-over');
});
a.addEventListener('dragleave', e => {
  const t = e.target.closest('.task');
  t && t.classList.remove('drag-over');
});
a.addEventListener('drop', e => {
  e.preventDefault();
  const t = e.target.closest('.task');
  if (!t || t === d) return;
  const r = t.getBoundingClientRect(),
    c = e.clientY > r.top + r.height / 2,
    s = Number(d.dataset.id);
  let n = o.findIndex(f => f.id === s);
  const i = o.splice(n, 1)[0],
    y = Number(t.dataset.id);
  let L = o.findIndex(f => f.id === y);
  c && (n += 1),
    o.splice(L, 0, i),
    t.classList.remove('drag-over'),
    c ? a.insertBefore(d, t.nextSibling) : a.insertBefore(d, t),
    g();
});
w();
b();
k();
