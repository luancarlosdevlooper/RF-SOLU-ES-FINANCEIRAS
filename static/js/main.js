const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, toque = matchMedia('(hover:none)').matches;
/* menu do celular */
const bg = $('.burger'), menu = $('#menu');
bg.addEventListener('click', () => bg.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); bg.setAttribute('aria-expanded', 'false'); } });
/* barra de progresso, cabeçalho e voltar ao topo */
const bar = $('.progress'), hdr = $('.top'), up = $('.up'), gridHero = $('.hero-grid');
addEventListener('scroll', () => {
  const h = document.documentElement; bar.style.setProperty('--sp', scrollY / (h.scrollHeight - h.clientHeight || 1));
  hdr.classList.toggle('sc', scrollY > 10); up.classList.toggle('show', scrollY > 700);
  if (!calm && scrollY < 900) gridHero.style.transform = `translateY(${scrollY * .08}px)`;
}, {passive: true});
up.addEventListener('click', () => scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'}));
/* aparecer ao rolar + contadores */
const cont = el => { const n = +el.dataset.count; if (calm) return; let t0; const s = t => { t0 ??= t; const k = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); k < 1 && requestAnimationFrame(s); }; requestAnimationFrame(s); };
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target; el.classList.add('in'); el.querySelectorAll?.('[data-count]').forEach(cont);
  setTimeout(() => el.classList.remove('rv', 'in', 'rv-l', 'rv-r', 'rv-s'), 1300); io.unobserve(el);
}), {threshold: .12});
$$('.card,.plan,.qcard,.steps li,.about>*,section h2,.sec-sub,.faq details,.sgrid div,.cmp-wrap,.rings,.wa-num,.contact .wbtn').forEach((el, i) => {
  el.classList.add('rv'); if (el.matches('.qcard,.steps li')) el.classList.add(i % 2 ? 'rv-r' : 'rv-l'); else if (el.matches('.sgrid div')) el.classList.add('rv-s');
  el.style.setProperty('--d', (i % 4) * .08 + 's'); io.observe(el);
});
/* título do topo palavra por palavra */
const h1 = $('.hero h1');
if (!calm) { let n = 0; h1.innerHTML = h1.textContent.trim().split(/\s+/).map(w => `<span class="hw"><i style="--i:${n++}">${w}</i></span>`).join(' '); }
/* efeitos de mouse (somente computador) */
if (!calm && !toque) {
  const gl = $('.glow'), cc = $('.cpfcard');
  addEventListener('pointermove', e => { gl.style.setProperty('--cx', e.clientX + 'px'); gl.style.setProperty('--cy', e.clientY + 'px'); }, {passive: true});
  $('.hero').addEventListener('pointermove', e => { const r = cc.getBoundingClientRect(); cc.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg'); cc.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg'); });
  $('.hero').addEventListener('pointerleave', () => { cc.style.setProperty('--rx', '0deg'); cc.style.setProperty('--ry', '0deg'); });
  $$('.plan').forEach(p => p.addEventListener('pointermove', e => { const r = p.getBoundingClientRect(); p.style.setProperty('--x', e.clientX - r.left + 'px'); p.style.setProperty('--y', e.clientY - r.top + 'px'); }));
  $$('.card:not(.flat),.plan').forEach(c => {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg'); c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 6 + 'deg'); });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });
  $$('.btn,.wbtn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', (e.clientX - r.left - r.width / 2) * .1 + 'px'); b.style.setProperty('--my', (e.clientY - r.top - r.height / 2) * .2 + 'px'); });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });
}
/* onda ao tocar nos botões */
document.addEventListener('click', e => {
  const b = e.target.closest('.btn,.wbtn'); if (!b || calm) return; const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, x = document.createElement('span');
  x.className = 'rip'; x.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`; b.style.position = b.style.position || 'relative'; b.style.overflow = 'hidden'; b.append(x); setTimeout(() => x.remove(), 650);
});

/* carrossel de planos: indicadores */
{
  const pl = $('.plans'), dots = $('.dots'), itens = [...pl.children];
  dots.replaceChildren(...itens.map((_, i) => { const d = document.createElement('i'); d.onclick = () => itens[i].scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'}); return d; }));
  const marca = () => { const c = pl.scrollLeft + pl.clientWidth / 2; let m = 0, dist = 1e9; itens.forEach((it, i) => { const d = Math.abs(it.offsetLeft - pl.offsetLeft + it.offsetWidth / 2 - c); if (d < dist) { dist = d; m = i; } }); [...dots.children].forEach((d, i) => d.classList.toggle('on', i === m)); };
  pl.addEventListener('scroll', marca, {passive: true}); marca();
}
/* menu: destaca a seção atual */
{
  const links = $$('nav a[href^="#"]'), alvos = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
  alvos.forEach(s => so.observe(s));
}
