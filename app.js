// ─── Поменять тут ───
const NAME = 'Sevgilim';   // как обратиться к жене
const TOPIC = 'sevgilim-f644c0a709f3806f';  // секретный канал уведомлений в приложении ntfy
// Фото пары: заменить файл img/us.jpg
// ────────────────────
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, g = !still && window.gsap;
$$('[data-name]').forEach(e => e.textContent = NAME + ',');

const ACTS = [['clay','Kulolçilik','Ikkimizga bitta guldon','kulolçilik'],['skate','Muz maydoni','Faqat qöl uşlaşib','muz maydoni'],['padel','Padel','Yutqazgan mehmon qiladi','padel'],['horse','Ot miniş','Otda sokin sayr','ot miniş'],['film','Kino','Popkorn ikkimizga','kino'],['museum','Muzey','San’at va sokinlik','muzey'],['park','Attraksionlar','Baland-baland uçamiz','attraksionlar']];
const FOODS = [['sushi','Suşi','suşi'],['burger','Burger','burger'],['italian','Italyança','italyan taomlari'],['cake','Desert','desert']].map(([k,t,v]) => [k,t,'',v]);
const heart = '<svg class="hrt" viewBox="0 0 38 38"><circle cx="19" cy="19" r="18" fill="#fff"/><path d="M19 29C9 22 7 17 8.5 13.5c1.8-4 7.5-4.5 10.5.5 3-5 8.7-4.5 10.5-.5C31 17 29 22 19 29z" fill="#a44f60"/></svg>';
const cards = (L, type, name) => L.map(([k,t,d,v]) => `<label class="opt photo"><input type="${type}" name="${name}" value="${v}" data-k="${k}"><img src="img/${k}.jpg" alt=""><span class="cap"><b>${t}</b>${d ? `<small data-d="${d}">${d}</small>` : ''}</span>${heart}</label>`).join('');
$('#acts').innerHTML = cards(ACTS, 'checkbox', 'act');
$('#foods').innerHTML = cards(FOODS, 'radio', 'food');
$('#acts').lastElementChild.classList.add('wide');
$$('.plain').forEach(e => e.insertAdjacentHTML('beforeend', heart));

// ── Рисованные веточки ──
$$('.sprig').forEach(svg => {
  const add = (d, t) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d); if (t) p.setAttribute('transform', t);
    svg.append(p); return p;
  };
  const stem = add('M186 182C176 128 130 78 34 40'), L = stem.getTotalLength();
  for (let i = 1; i < 10; i++) {
    const t = i / 10.5 * L, a = stem.getPointAtLength(t), b = stem.getPointAtLength(t + 1);
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + (i % 2 ? 48 : -48);
    add('M0 0C8-11 24-12 36 0C24 11 9 9 0 0M0 0Q16-2 29 0', `translate(${a.x} ${a.y}) rotate(${ang}) scale(${1.15 - i * .05})`);
  }
  for (let i = 0; i < 7; i++) add('M0 0C-13-11-13-25 0-31C13-25 13-11 0 0', `translate(34 40) rotate(${i * 51.4})`);
  for (let i = 0; i < 5; i++) add('M0 0C-7-6-7-13 0-16C7-13 7-6 0 0', `translate(34 40) rotate(${i * 72 + 20})`);
  svg.querySelectorAll('path').forEach(p => p.setAttribute('pathLength', 1));
});
const draw = s => g && g.fromTo(s.querySelectorAll('.sprig path'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: .07, ease: 'power1.inOut' });

// ── Лепестки ──
const petals = (() => {
  if (still) return { burst() {}, calm() {} };
  const c = $('#petals'), x = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
  let W, H, list = [], max = 13;
  const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; };
  size(); addEventListener('resize', () => { if (innerWidth !== W || innerHeight > H) size(); });
  const sprite = (a, b, blur) => {
    const s = document.createElement('canvas'); s.width = s.height = 80;
    const k = s.getContext('2d'); if (blur) k.filter = `blur(${blur}px)`;
    k.translate(40, 40);
    const gr = k.createRadialGradient(0, 22, 2, 0, 0, 44);
    gr.addColorStop(0, b); gr.addColorStop(1, a); k.fillStyle = gr;
    k.beginPath(); k.moveTo(0, 30); k.bezierCurveTo(-30, 18, -30, -20, -8, -29); k.quadraticCurveTo(0, -22, 8, -29); k.bezierCurveTo(30, -20, 30, 18, 0, 30); k.fill();
    k.strokeStyle = '#ffffff55';
    for (const q of [-9, 0, 9]) { k.beginPath(); k.moveTo(0, 26); k.quadraticCurveTo(q, 0, q * 1.3, -20); k.stroke(); }
    return s;
  };
  const S = [sprite('#f9dfe1', '#eaaab4', 0), sprite('#f6d0d4', '#dd93a1', 0), sprite('#fbe7e6', '#f0bcc3', 3)];
  const R = (a, b) => a + Math.random() * (b - a);
  const mk = o => ({ x: R(0, W), y: R(-H, -30), s: R(14, 30), vx: R(-.3, .3), vy: R(.5, 1.1), a: R(0, 6), va: R(-.02, .02), f: R(0, 6), vf: R(.015, .04), k: S[Math.random() * 3 | 0], b: 0, ...o });
  for (let i = 0; i < max; i++) list.push(mk());
  const tick = () => {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    list = list.filter(p => {
      p.f += p.vf; p.a += p.va;
      if (p.b) { p.vx *= .965; p.vy = p.vy * .965 + .055; }
      p.x += p.vx + Math.sin(p.f) * .6; p.y += p.vy;
      if (p.y > H + 40) { if (p.b || list.length > max) return false; Object.assign(p, mk({ y: -30 })); }
      x.save(); x.translate(p.x, p.y); x.rotate(p.a);
      x.scale(p.s / 60, p.s / 60 * (.3 + .7 * Math.abs(Math.cos(p.f))));
      x.globalAlpha = .92; x.drawImage(p.k, -40, -40); x.restore();
      return true;
    });
    while (list.length < max) list.push(mk({ y: -30 }));
    requestAnimationFrame(tick);
  };
  tick();
  return {
    burst(px, py, n = 34) { for (let i = 0; i < n; i++) { const a = R(-Math.PI, 0), v = R(3, 13); list.push(mk({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, b: 1 })); } },
    calm(n) { max = n; }
  };
})();

// ── Конверт ──
['roses', 'peony', 'paper', 'flap', 'us'].forEach(n => { new Image().src = `img/${n}.jpg`; });
if (g) {
  g.set('.flap,.lining', { transformPerspective: 1100 });
  g.to('.silk', { scale: 1.08, duration: 16, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  g.from('.env', { y: 60, rotation: -5, opacity: 0, duration: 1.3, ease: 'power3.out' });
  g.from('.tip', { opacity: 0, delay: 1, duration: .8 });
  g.to('.scene', { y: -8, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  g.to('.seal', { scale: 1.05, duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.3 });
}
let opened = false;
$('#env').onclick = () => {
  if (opened) return; opened = true;
  if (!g) return show(1);
  g.killTweensOf('.env,.tip,.scene,.seal');
  const h = $('#env').offsetHeight, mid = innerHeight / 2;
  window.tl = g.timeline()
    // печать нажали, конверт выровнялся
    .to('.seal', { scale: .92, duration: .14, ease: 'power2.out' }, 0)
    .to('.seal', { scale: 1, duration: .3, ease: 'back.out(3)' }, .14)
    .to('.tip', { opacity: 0, duration: .3 }, 0)
    .to('.scene', { y: 0, duration: .4, ease: 'power2.out' }, 0)
    .to('.env', { y: h * .3, rotation: 0, opacity: 1, duration: 1.2, ease: 'power2.inOut' }, .3)
    // клапан: лицевая сторона встаёт на ребро, дальше видна подкладка
    .to('.fshade', { opacity: 0, duration: .5 }, .45)
    .to('.flap', { rotationX: 90, duration: .6, ease: 'power2.in' }, .45)
    .set('.flap', { autoAlpha: 0 }, 1.05)
    .fromTo('.lining', { rotationX: -90, visibility: 'visible' }, { rotationX: 0, duration: .7, ease: 'power2.out', immediateRender: false }, 1.05)
    .add(() => petals.burst(innerWidth / 2, mid - h * .1), 1.1)
    // письмо выезжает, конверт уходит вниз
    .to('.card', { y: -h * .55, duration: 1.1, ease: 'power2.inOut' }, 1.5)
    .to('.cast,.back,.lining,.pocket', { y: innerHeight * 1.1, duration: 1.1, ease: 'power2.in' }, 2.5)
    .to('.card', { y: -h * .3, duration: 1.2, ease: 'power2.inOut' }, 2.5)
    // письмо растворяется в бумагу страницы
    .to('.card', { scale: 1.3, duration: .8, ease: 'power2.in' }, 4)
    .to('#sheet', { opacity: 1, duration: .55, ease: 'power1.inOut' }, 4.25)
    .add(() => show(1), 4.85);
};

// ── Шаги ──
let cur = 0, busy = false;
function show(n) {
  if (busy) return; busy = true;
  const from = $('#s' + cur), to = $('#s' + n);
  const swap = () => {
    from.hidden = true; if (g) g.set(from, { clearProps: 'all' });
    cur = n; to.hidden = false; busy = false;
    $('#flower').classList.toggle('on', n >= 5);
    $('#petals').style.zIndex = n >= 5 ? 50 : 0;
    petals.calm(n === 6 ? 22 : n === 5 ? 14 : n === 1 ? 9 : 4);
    if (n === 5) summary();
    scrollTo(0, 0); to.querySelector('h1,h2').focus({ preventScroll: true });
    if (!g) return;
    draw(to);
    if (n === 6) {
      const p = $('.lineheart path'), L = p.getTotalLength();
      g.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 2.2, ease: 'power1.inOut' });
      g.fromTo('.lineheart', { scale: 1 }, { scale: 1.07, duration: .9, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2.2, transformOrigin: '50% 50%' });
      g.fromTo('#s6 h2 span', { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% -10% -20% 0%)', duration: 1.4, stagger: 1.2, delay: 1.2, ease: 'power1.inOut' });
      g.fromTo('#s6 p', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.4, stagger: 1.1, delay: 5.2 });
      petals.burst(innerWidth / 2, innerHeight * .4, 50);
      return;
    }
    const kids = [...to.children].filter(e => !e.matches('.sprig,fieldset,.bg')).concat([...to.querySelectorAll('.opt,legend')]);
    g.fromTo(kids, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .05, ease: 'power2.out', clearProps: 'transform,opacity', overwrite: true });
    if (n === 1) g.fromTo('#s1 .name', { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% -10% -20% 0%)', duration: 1.6, ease: 'power1.inOut', delay: .2 });
    if (n === 2) {
      g.fromTo('.hero div', { scale: 1.2 }, { scale: 1, duration: 5, ease: 'power2.out' });
      g.fromTo('.rays', { rotation: 0 }, { rotation: 360, svgOrigin: '31 31', duration: 24, repeat: -1, ease: 'none', overwrite: true });
      g.fromTo('.star', { opacity: 1 }, { opacity: .15, duration: 1.2, yoyo: true, repeat: -1, stagger: .5, overwrite: true });
    }
    if (n === 5) g.fromTo('.stamp', { scale: 3, opacity: 0, rotation: -40 }, { scale: 1, opacity: 1, rotation: -10, duration: .55, delay: 1.15, ease: 'power4.in', onComplete() {
      const b = $('.stamp').getBoundingClientRect();
      petals.burst(b.left + 50, b.top + 40, 26);
      g.fromTo('.ticket', { y: 5 }, { y: 0, duration: .4, ease: 'elastic.out(1,.4)' });
    } });
  };
  g && cur ? g.to(from, { opacity: 0, duration: .3, ease: 'power2.in', onComplete: swap }) : swap();
}
$$('[data-back]').forEach(b => b.onclick = () => show(cur - 1));
$$('[data-next]').forEach(b => b.onclick = () => show(cur + 1));
$('#yes').onclick = () => show(2);

// Убегающая кнопка: четыре прыжка, потом сдаётся
(() => {
  const b = $('#maybe'), says = ['Qoçdim!', 'Balki, ha?', 'Sal qoldi', 'Mayli, roziman'], pos = [[-30,-90],[-150,-150],[-60,-220],[0,0]];
  let n = 0, skip = false;
  const dodge = () => { b.textContent = says[n]; b.style.transform = `translate(${pos[n][0]}px,${pos[n][1]}px)`; n++; };
  b.onpointerdown = () => { skip = n < 4; if (skip) dodge(); };
  b.onclick = e => { if (skip && e.detail) { skip = false; return; } n < 4 ? dodge() : show(2); };
})();

// ── Стираемый слой на фото ──
(() => {
  const c = $('#scratch'), x = c.getContext('2d'), W = c.width = 464, H = c.height = 592, img = new Image(), cells = new Set();
  let on = false, last, done = false;
  const paint = () => {
    if (cells.size) return;
    x.globalCompositeOperation = 'source-over';
    if (img.width) x.drawImage(img, 130, 60, 549, 700, 0, 0, W, H); else { x.fillStyle = '#f3dad7'; x.fillRect(0, 0, W, H); }
    const r = x.createRadialGradient(W/2, H/2, 30, W/2, H/2, 200);
    r.addColorStop(0, '#fbeae6'); r.addColorStop(.5, '#fbeae6e0'); r.addColorStop(1, '#fbeae600');
    x.fillStyle = r; x.fillRect(0, 0, W, H);
    x.fillStyle = '#a44f60'; x.textAlign = 'center';
    x.font = '68px "Great Vibes","Marck Script",cursive'; x.fillText('Sirli surat', W/2, H/2 + 4);
    x.font = '600 36px Cormorant,serif'; x.fillText('barmoq bilan oçiladi', W/2, H/2 + 56);
  };
  img.onload = paint; img.src = 'img/flap.jpg'; paint();
  if (document.fonts) document.fonts.load('68px "Great Vibes"', 'Sirli surat').then(paint);
  const finish = () => {
    if (done) return; done = true; c.style.pointerEvents = 'none';
    const b = c.getBoundingClientRect(); petals.burst(b.left + b.width / 2, b.top + b.height / 2, 16);
    g ? g.to(c, { opacity: 0, duration: .9, onComplete: () => c.remove() }) : c.remove();
  };
  const rub = e => {
    const b = c.getBoundingClientRect(), px = (e.clientX - b.left) / b.width * W, py = (e.clientY - b.top) / b.height * H;
    x.globalCompositeOperation = 'destination-out'; x.lineWidth = 92; x.lineCap = 'round';
    x.beginPath(); x.moveTo(...(last || [px, py])); x.lineTo(px + .1, py); x.stroke(); last = [px, py];
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) cells.add((px / 46 + i | 0) + '_' + (py / 46 + j | 0));
    if (cells.size > 58) finish();
  };
  c.onpointerdown = e => { on = true; last = null; try { c.setPointerCapture(e.pointerId); } catch {} rub(e); };
  c.onpointermove = e => on && rub(e);
  c.onpointerup = c.onpointercancel = () => on = false;
  c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(); } };
})();

// ── Выбор и ответ ──
const picked = n => $$(`input[name=${n}]:checked`).map(i => i.value);
document.addEventListener('change', e => {
  $('#s2 [data-next]').disabled = !(picked('day').length && picked('time').length);
  const horse = $('[data-k=horse]'), late = picked('time')[0] === 'keçqurun', note = horse.parentElement.querySelector('small');
  if (late) horse.checked = false;
  note.textContent = late ? 'Otlar keçqurun uxlaydi' : note.dataset.d;
  const a = picked('act');
  $$('input[name=act]').forEach(i => i.disabled = (a.length >= 2 && !i.checked) || (i === horse && late));
  $('#hint').textContent = a.length === 2 ? 'Ikkita tanlandi. Birini olib, almaştirsa böladi' : '';
  $('#s3 [data-next]').disabled = !a.length;
  $('#s4 [data-next]').disabled = !picked('food').length;
});
const plan = () => ({ when: `${picked('day')[0]}, ${picked('time')[0]}`, act: picked('act').join(' va '), food: picked('food')[0] });
const cap = t => t[0].toUpperCase() + t.slice(1);
function message() {
  const p = plan(), w = $('#wish').value.trim();
  return [cap(p.when), cap(p.act), cap(p.food)].join('\n') + (w ? `\nIstak: ${w}` : '');
}
function summary() {
  const p = plan();
  $('#rDay').textContent = cap(p.when); $('#rAct').textContent = cap(p.act); $('#rFood').textContent = cap(p.food);
  $('#out').hidden = $('#copy').hidden = true; $('#send').hidden = false; $('#sent').textContent = '';
}

// ── Уведомление мужу ──
async function notify() {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 9000);
  try {
    const r = await fetch('https://ntfy.sh/', { method: 'POST', signal: stop.signal, body: JSON.stringify({ topic: TOPIC, title: 'Taklif qabul qilindi!', message: message(), priority: 5, tags: ['love_letter'] }) });
    return r.ok;
  } catch { return false; } finally { clearTimeout(t); }
}
$('#send').onclick = async () => {
  const b = $('#send'); b.disabled = true; b.textContent = 'Yuborilyapti…';
  const ok = await notify();
  b.disabled = false; b.textContent = 'Yuboriş';
  if (ok) return show(6);
  // не ушло: даём скопировать ответ руками
  $('#out').textContent = message(); $('#out').hidden = false;
  b.hidden = true; $('#copy').hidden = false;
  $('#sent').textContent = 'Javob yuborilmadi. Nusxa olib, Telegramda yuborsa böladi';
};
$('#copy').onclick = async () => { try { await navigator.clipboard.writeText(message()); } catch { getSelection().selectAllChildren($('#out')); $('#sent').textContent = 'Şu matnni belgilab, Telegramda yuborsa böladi'; $('#copy').textContent = 'Davom etiş'; $('#copy').onclick = () => show(6); return; } show(6); };
