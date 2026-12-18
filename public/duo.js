// iPhone Duo (pieghevole): l'app sceglie il layout guardando lo schermo, come chiedono le linee guida Apple.
// Safari non dice né il modello né se il telefono è piegato: contano larghezza, forma e margini di sicurezza.
//   chiuso:       schermo esterno (466×678 pt), iOS mette ora e Dynamic Island in una colonna a destra →
//                 i tab vanno in quella colonna, Indietro in cima.
//   aperto:       schermo interno in orizzontale (951×669) → sezione a sinistra, chat a destra, la piega in mezzo;
//                 in Allenamento la scheda usa le due metà (esercizio e scaletta a sinistra, serie a destra).
//   in verticale: schermo interno ruotato (669×951) → barre orizzontali, contenuto su due colonne.
// Gli altri iPhone (stretti e alti, senza colonna) restano come sempre.
// Solo per gli utenti debug: la posa si può forzare dalle Impostazioni (chiave palestrina.duoForce).

const $ = (id) => document.getElementById(id);
const H = document.documentElement;
const POSES = ['closed', 'land', 'open'];
let pose = null;
let canForce = () => false;
let onChange = () => {};

function inset(side) {
  const d = document.createElement('div');
  d.style.cssText = `position:absolute;visibility:hidden;width:env(safe-area-inset-${side})`;
  document.body.append(d);
  const v = d.getBoundingClientRect().width;
  d.remove();
  return Math.round(v);
}

export function duoForce() {
  try { return JSON.parse(localStorage.getItem('palestrina.duoForce')) || 'auto'; } catch { return 'auto'; }
}
export function setDuoForce(v) {
  try {
    if (v === 'auto') localStorage.removeItem('palestrina.duoForce');
    else localStorage.setItem('palestrina.duoForce', JSON.stringify(v));
  } catch { /* storage non disponibile */ }
  update();
}

/** Posa riconosciuta dallo schermo, senza forzature. */
export function detectPose() {
  const w = innerWidth, h = innerHeight;
  const big = Math.min(w, h) >= 600 && Math.max(w, h) < 1000; // schermo interno (iPad e Mac sono più grandi)
  if (big) return w > h ? 'land' : 'open';
  if (w >= h || w >= 600) return null;
  const col = inset('right') - inset('left'); // colonna di sistema a destra
  if (col >= 30 || w / h >= 0.6) return 'closed'; // gli altri iPhone sono molto più stretti (circa 0,46)
  return null;
}

function update() {
  // con la tastiera aperta l'altezza cambia: il layout resta quello di prima
  if (document.body.classList.contains('keyboard')) return;
  const f = canForce() ? duoForce() : 'auto';
  const next = f === 'off' ? null : POSES.includes(f) ? f : detectPose();
  if (next === pose) return;
  pose = next;
  H.classList.remove('duo-on', ...POSES.map((p) => `duo-${p}`));
  if (pose) H.classList.add('duo-on', `duo-${pose}`);
  placeChat();
  onChange(pose);
}

/** Aperto in orizzontale: la chat sta sempre a destra. */
export const duoSplit = () => pose === 'land';
export const duoPose = () => pose;

const pane = document.createElement('section');
pane.className = 'duo-chat';
let chatHome = null, chatNext = null;
function placeChat() {
  const panel = document.querySelector('.tab-panel.chat');
  if (!panel) return;
  if (!chatHome) { chatHome = panel.parentNode; chatNext = panel.nextSibling; }
  if (duoSplit()) {
    if (!pane.isConnected) document.body.insertBefore(pane, $('chat-form'));
    pane.append(panel);
    requestAnimationFrame(() => (pane.scrollTop = pane.scrollHeight));
  } else if (pane.contains(panel)) chatHome.insertBefore(panel, chatNext);
  H.classList.toggle('duo-split', duoSplit());
}
/** Dove scorre la chat: la sua colonna quando è affiancata, altrimenti l'area che scorre dell'app. */
export const chatScroller = () => (pane.isConnected && duoSplit() ? pane : $('scroller'));

// ---------- Indietro in cima alla colonna dei tab ----------
function setupBack() {
  const top = document.createElement('div');
  top.className = 'duo-top';
  top.innerHTML = '<button class="duo-back" type="button" aria-label="Indietro" hidden><svg viewBox="0 0 11 18"><path d="M9 2 2 9l7 7"/></svg></button>';
  $('tabbar').prepend(top);
  const back = top.querySelector('.duo-back');
  const cur = () => (pose === 'closed' || pose === 'land')
    && [...document.querySelectorAll('.tab-panel:not([hidden]) .wo-back')].find((b) => b.offsetParent !== null) || null;
  back.addEventListener('click', () => { const b = cur(); if (b) b.click(); });
  setInterval(() => { back.hidden = !cur(); }, 250);
}

// ---------- Allenamento sull'iPhone aperto: le due metà ----------
const ACT = '.wo-last, .wo-mobs, .wo-tmr, .wo-sets, .wo-rounds, .wo-cexs, .wo-list';
function setupWorkout() {
  const wo = $('workout');
  if (!wo) return;
  const split = () => {
    if (!H.classList.contains('duo-wo')) return;
    const tiles = [...wo.querySelectorAll('#wo-sheet .wo-tile')];
    wo.querySelectorAll('.wo-page:not(.duo-2)').forEach((pg) => {
      pg.classList.add('duo-2');
      const L = document.createElement('div'), R = document.createElement('div');
      L.className = 'duo-L'; R.className = 'duo-R';
      let right = false;
      [...pg.children].forEach((c) => {
        if (c.matches(ACT)) right = true;
        (right && !c.matches('.wo-pcard') ? R : L).append(c);
      });
      if (tiles.length > 1) { // scaletta della scheda: un tocco per andare a un esercizio
        const s = document.createElement('div');
        s.className = 'duo-scal';
        s.innerHTML = '<p class="duo-scal-h">Scaletta della scheda</p>' + tiles.map((t) => {
          const x = t.cloneNode(true);
          x.classList.toggle('cur', x.dataset.k === pg.dataset.k);
          x.removeAttribute('data-k');
          return x.outerHTML;
        }).join('');
        L.append(s);
      }
      pg.append(L, R);
    });
  };
  const unsplit = () => {
    wo.querySelectorAll('.wo-page.duo-2').forEach((pg) => {
      pg.classList.remove('duo-2');
      pg.querySelectorAll('.duo-scal').forEach((s) => s.remove());
      const L = pg.querySelector(':scope > .duo-L'), R = pg.querySelector(':scope > .duo-R');
      const kids = [...(L ? L.children : []), ...(R ? R.children : [])];
      const pc = kids.find((c) => c.matches('.wo-pcard'));
      const list = kids.filter((c) => c !== pc);
      if (pc) list.splice(list.findIndex((c) => c.matches('.wo-rest')) + 1 || list.length, 0, pc);
      list.forEach((c) => pg.append(c));
      if (L) L.remove();
      if (R) R.remove();
    });
  };
  // Una pagina alla volta: niente scorrimento a tutto schermo tra un esercizio e l'altro.
  // Ogni metà scorre per conto suo e ha la sua animazione: a sinistra l'esercizio sfuma e si avvicina
  // (la scaletta non si muove, cambia solo l'esercizio evidenziato), a destra le serie salgono dal basso andando
  // avanti e scendono dall'alto tornando indietro.
  let lastK = -1, lastSch = '';
  const mem = {}; // posizione di scorrimento di ogni metà, per esercizio
  const curK = () => {
    const dots = [...wo.querySelectorAll('#wo-dots button')];
    const i = dots.findIndex((d) => d.classList.contains('cur'));
    return i < 0 ? 0 : i;
  };
  const show = () => {
    const pager = wo.querySelector('#wo-pager');
    const pg = !!pager && H.classList.contains('duo-wo');
    if (pg !== H.classList.contains('duo-pg')) H.classList.toggle('duo-pg', pg); // classList scrive anche se non cambia niente
    if (!pager || !H.classList.contains('duo-wo')) { lastK = -1; return; }
    const sch = (wo.querySelector('.wo-top .bl') || {}).textContent || '';
    const schId = sch.replace(/·.*$/, '');
    if (schId !== lastSch) { lastSch = schId; lastK = -1; Object.keys(mem).forEach((x) => delete mem[x]); }
    const k = curK();
    const page = pager.querySelector(`.wo-page[data-k="${k}"]`);
    if (!page) return;
    pager.querySelectorAll('.wo-page.duo-cur').forEach((p) => p !== page && p.classList.remove('duo-cur'));
    const fresh = !page.classList.contains('duo-cur');
    if (fresh) page.classList.add('duo-cur'); // solo se serve: ogni scrittura risveglia l'osservatore
    const L = page.querySelector(':scope > .duo-L'), R = page.querySelector(':scope > .duo-R');
    if (fresh && L && R) {
      const m = mem[k];
      L.scrollTop = m ? m.l : 0;
      R.scrollTop = m ? m.r : 0;
      if (lastK >= 0 && lastK !== k) {
        const dir = k > lastK ? 'next' : 'prev';
        void page.offsetWidth;
        page.classList.add(`duo-in-${dir}`);
        clearTimeout(page._duoT);
        page._duoT = setTimeout(() => page.classList.remove(`duo-in-${dir}`), 600);
      }
    }
    lastK = k;
  };
  wo.addEventListener('scroll', (e) => {
    const h = e.target;
    if (!h.classList || !(h.classList.contains('duo-L') || h.classList.contains('duo-R'))) return;
    const pg = h.parentNode, k = pg && pg.dataset.k;
    if (k == null) return;
    mem[k] = mem[k] || { l: 0, r: 0 };
    mem[k][h.classList.contains('duo-L') ? 'l' : 'r'] = h.scrollTop;
  }, { capture: true, passive: true });
  // scorrere col dito di lato sulle serie cambia esercizio, come prima
  let sx = null, sy = 0;
  wo.addEventListener('touchstart', (e) => {
    if (!H.classList.contains('duo-pg') || !e.target.closest('.wo-pager')) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  wo.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const to = wo.querySelectorAll('#wo-dots button')[curK() + (dx < 0 ? 1 : -1)];
    if (to) to.click();
  }, { passive: true });
  new MutationObserver(() => { split(); show(); }).observe(wo, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  setInterval(() => {
    const on = duoSplit() && document.body.dataset.tab === 'allenamento';
    if (on === H.classList.contains('duo-wo')) return;
    H.classList.toggle('duo-wo', on);
    if (on) split(); else unsplit();
    show();
    const p = wo.querySelector('#wo-pager'); // stessa pagina dopo il cambio di larghezza
    if (p) setTimeout(() => {
      const a = p.children[0], b = p.children[1], step = b ? b.offsetLeft - a.offsetLeft : p.clientWidth || 1;
      p.scrollLeft = Math.round(p.scrollLeft / step) * step;
    }, 30);
  }, 200);
}

export function initDuo(opts = {}) {
  if (opts.canForce) canForce = opts.canForce;
  if (opts.onChange) onChange = opts.onChange;
  setupBack();
  setupWorkout();
  addEventListener('resize', update); // aprire o chiudere il telefono cambia la misura, non l'orientamento
  if (window.visualViewport) visualViewport.addEventListener('resize', update);
  update();
}
export const duoRefresh = update;
