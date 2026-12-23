// Barras comparativas: <div class="cmp" data-n="Etiqueta" data-v="asesoresHN,lideresHN" data-gt="asesoresGT,lideresGT">
for (const el of document.querySelectorAll('.cmp')) {
  const v = el.dataset.v.split(','), g = (el.dataset.gt || '').split(',');
  const max = +(el.dataset.max || 100), unit = el.dataset.unit ?? '%';
  const row = (i) => `<div class="tr ${i ? 'l' : ''}"><div class="bar"><i style="width:${v[i] / max * 100}%"></i>` +
    (g[i] ? `<u style="left:${g[i] / max * 100}%"></u>` : '') +
    `</div><span>${v[i]}${unit}${g[i] ? `<small>GT ${g[i]}</small>` : ''}</span></div>`;
  el.innerHTML = `<div class="nm">${el.dataset.n}</div><div>${row(0)}${row(1)}</div>`;
}

const slides = [...document.querySelectorAll('.slide')];
const stage = document.getElementById('stage'), box = document.getElementById('stagebox');
const dots = document.getElementById('dots'), counter = document.getElementById('count');
let cur = 0;
slides.forEach((s, i) => {
  const f = s.querySelector('.pg');
  if (f) f.textContent = `${String(i + 1).padStart(2, '0')} / ${slides.length}`;
  const d = document.createElement('i');
  d.title = s.dataset.title;
  d.onclick = () => go(i);
  dots.appendChild(d);
});
function go(i) {
  cur = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, k) => s.classList.toggle('on', k === cur));
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k === cur));
  counter.textContent = `${cur + 1} / ${slides.length}`;
  history.replaceState(null, '', `#${cur + 1}`);
}
function fit() {
  const k = Math.min((innerWidth - 16) / 1280, (innerHeight - 60) / 720);
  stage.style.transform = `scale(${k})`;
  box.style.width = 1280 * k + 'px';
  box.style.height = 720 * k + 'px';
}
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);
document.getElementById('full').onclick = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
addEventListener('keydown', (e) => {
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(cur + 1); }
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) go(cur - 1);
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(slides.length - 1);
});
let x0 = null;
addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
});
addEventListener('resize', fit);
addEventListener('hashchange', () => go((+location.hash.slice(1) || 1) - 1));
fit();
go((+location.hash.slice(1) || 1) - 1);
