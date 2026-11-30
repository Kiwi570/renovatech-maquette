/* Renovatech · effets propres au client. Le socle gère l'ouverture, le voile, l'en-tête, le défilement
   et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan (data-effet) : maison-ouverture, chantier, mission, couches, carte-chantiers, maison-plein, numero. */
import { demarrer, versObjet, partir, quand } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const COUCHES = ['gros-oeuvre', 'toiture', 'isolation', 'techniques', 'parachevement'];

/* Schéma de la maison : allume les couches choisies. */
function allumer(svg, ids) {
  if (!svg) return;
  $$('[data-couche]', svg).forEach((g) => g.classList.toggle('allume', ids.includes(g.dataset.couche)));
}

/* ---------- Accueil : la maison s'ouvre au défilement (traces du logo qui s'écartent). ---------- */
function maisonOuverture() {
  const bloc = $('[data-effet="maison-ouverture"]');
  if (!bloc || !gsap || !ST) return;
  const sec = bloc.closest('section');
  gsap.fromTo(bloc, { y: 0 }, { y: () => Math.min(90, innerHeight * 0.1), ease: 'none', immediateRender: false, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  $$('.trace', bloc).forEach((t, i) => {
    gsap.fromTo(t, { xPercent: 0 }, { xPercent: -(3 - i) * 5, ease: 'none', immediateRender: false, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Accueil : le chantier couche par couche (cadre collant). ---------- */
function chantier() {
  const sec = $('.couches');
  if (!sec || !gsap || !ST) return;
  const schema = $('.couches-schema', sec);
  const svg = $('svg', schema);
  const etapes = $$('[data-etape]', sec);
  const cartes = $$('[data-couche-carte]', sec);
  schema.dataset.effet = 'chantier';
  let courant = -1;
  const poser = (i) => {
    if (i === courant) return;
    courant = i;
    allumer(svg, COUCHES.slice(0, i + 1));
    etapes.forEach((e, k) => e.classList.toggle('actif', k === i));
    cartes.forEach((c, k) => c.classList.toggle('visible', k === i));
  };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    poser(0);
    const st = ST.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: (s) => poser(Math.min(4, Math.floor(s.progress * 5.001))), onRefresh: (s) => poser(Math.min(4, Math.floor(s.progress * 5.001))) });
    const tw = gsap.fromTo(schema, { y: 26, scale: 0.94 }, { y: -18, scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true } });
    return () => { st.kill(); tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); courant = -1; };
  });
  mm.add('(max-width: 900px)', () => {
    cartes.forEach((c) => c.classList.add('visible'));
    const st = ST.create({ trigger: schema, start: 'top 85%', end: 'bottom 25%', onUpdate: (s) => { const i = Math.min(4, Math.floor(s.progress * 5.001)); if (i !== courant) { courant = i; allumer(svg, COUCHES.slice(0, i + 1)); } } });
    const tw = gsap.fromTo(schema, { y: 30 }, { y: -10, ease: 'none', scrollTrigger: { trigger: schema, start: 'top bottom', end: 'bottom top', scrub: true } });
    return () => { st.kill(); tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); courant = -1; };
  });
}

/* ---------- Accueil : composer sa mission, complète ou partielle. ---------- */
function mission() {
  const f = $('[data-mission]');
  if (!f) return;
  const svg = $('.mission-schema svg', f);
  const nom = $('[data-mission-nom]', f), detail = $('[data-mission-detail]', f), bouton = $('[data-mission-envoyer]', f);
  const noms = Object.fromEntries($$('input[name="postes"]', f).map((i) => [i.value, i.nextElementSibling.textContent.trim().toLowerCase()]));
  const T = { complete: nom.textContent.trim(), completeTexte: detail.textContent.trim(), partielle: 'Mission partielle', aucune: 'Choisissez au moins un poste', aucuneTexte: 'Cochez les couches du chantier à nous confier.' };
  const maj = () => {
    const postes = $$('input[name="postes"]:checked', f).map((i) => i.value);
    allumer(svg, postes);
    if (postes.length === COUCHES.length) { nom.textContent = T.complete; detail.textContent = T.completeTexte; }
    else if (postes.length) { nom.textContent = T.partielle; detail.textContent = postes.map((p) => noms[p]).join(', ').replace(/^./, (x) => x.toUpperCase()) + '.'; }
    else { nom.textContent = T.aucune; detail.textContent = T.aucuneTexte; }
    bouton.hidden = !postes.length;
  };
  f.addEventListener('change', maj);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = ($('input[name="type"]:checked', f) || {}).value || '';
    const postes = $$('input[name="postes"]:checked', f).map((i) => i.value).join(',');
    const url = new URL(f.getAttribute('action'), location.href);
    url.search = new URLSearchParams({ type, postes }).toString();
    partir(url.href, 'Contact');
  });
  maj();
  if (gsap && ST) {
    const schema = $('.mission-schema', f);
    gsap.fromTo(schema, { y: 24, rotate: -2 }, { y: -12, rotate: 0, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  }
}

/* ---------- Appel final : les maisons du logo se déploient au défilement. ---------- */
function couches() {
  if (!gsap || !ST) return;
  $$('[data-effet="couches"]').forEach((bloc) => {
    const maisons = $$('.marque-maison', bloc);
    const tl = gsap.timeline({ scrollTrigger: { trigger: bloc, start: 'top 90%', end: 'bottom 35%', scrub: true } });
    tl.fromTo(bloc, { y: 40 }, { y: -20, ease: 'none', duration: 1 }, 0);
    maisons.forEach((m, i) => tl.fromTo(m, { x: (3 - i) * 26 }, { x: 0, ease: 'power2.out', duration: 0.6 }, i * 0.1));
  });
}

/* ---------- Réalisations : la carte des chantiers (trajets tracés depuis Bruxelles). ---------- */
function carteChantiers() {
  const c = $('[data-effet="carte-chantiers"]');
  if (!c || !gsap) return null;
  const routes = $$('.carte-route', c), points = $$('.carte-lieu', c);
  if (ST) gsap.fromTo(c, { y: 0 }, { y: () => -Math.min(60, innerHeight * 0.06), ease: 'none', immediateRender: false, scrollTrigger: { trigger: c.closest('section'), start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  return (tl, t0) => {
    tl.fromTo(points, { scale: 0.4, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, t0);
    routes.forEach((r, i) => tl.fromTo(r, { strokeDasharray: '1000 1000', strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, t0 + 0.15 + i * 0.12));
    tl.call(() => routes.forEach((r) => gsap.set(r, { strokeDasharray: '14 16', strokeDashoffset: 0 })), null, t0 + 1.4);
  };
}
function carteFinale() {
  if (gsap) { gsap.set('.carte-route', { strokeDasharray: '14 16', strokeDashoffset: 0 }); gsap.set('.carte-lieu', { scale: 1, opacity: 1 }); }
}

/* ---------- Savoir-faire : l'image s'ouvre depuis la maison jusqu'au plein cadre. ---------- */
function maisonPlein() {
  const fig = $('[data-effet="maison-plein"]');
  if (!fig || !gsap) return null;
  if (ST) gsap.fromTo(fig, { scale: 1 }, { scale: 1.08, ease: 'none', immediateRender: false, scrollTrigger: { trigger: fig.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  return (tl, t0) => tl.fromTo(fig, { clipPath: 'polygon(50% 18%, 66% 34%, 66% 82%, 34% 82%, 34% 34%)' }, { clipPath: 'polygon(50% -30%, 130% 0%, 130% 100%, -30% 100%, -30% 0%)', duration: 1.1, ease: 'power3.inOut' }, t0);
}

/* ---------- Contact : le numéro arrive chiffre par groupe, puis glisse au défilement. ---------- */
function numero() {
  const n = $('[data-effet="numero"]');
  if (!n || !gsap) return null;
  if (ST) gsap.fromTo(n, { x: 0 }, { x: () => Math.min(40, innerWidth * 0.03), ease: 'none', immediateRender: false, scrollTrigger: { trigger: n.closest('section'), start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  return (tl, t0) => tl.fromTo($$('span', n), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: 'power3.out' }, t0);
}

/* ---------- Réalisations : visionneuse (chaque photo a son lien #photo-…). ---------- */
function visionneuse() {
  const v = $('[data-visionneuse]');
  if (!v) return;
  const liens = $$('[data-photo]');
  const img = $('img', v), titre = $('[data-visionneuse-titre]', v);
  let i = -1, origine = null;
  const montrer = (k) => {
    i = (k + liens.length) % liens.length;
    const a = liens[i];
    img.src = a.dataset.grande; img.alt = a.dataset.alt; titre.textContent = a.dataset.titre;
    history.replaceState(null, '', '#' + a.closest('li').id);
  };
  const ouvrir = (k, depuis) => {
    origine = depuis || null; v.hidden = false; document.documentElement.classList.add('defilement-bloque');
    montrer(k); $('[data-visionneuse-fermer]', v).focus();
  };
  const fermer = () => {
    v.hidden = true; document.documentElement.classList.remove('defilement-bloque');
    history.replaceState(null, '', location.pathname + location.search);
    if (origine) origine.focus();
  };
  liens.forEach((a, k) => a.addEventListener('click', (e) => { e.preventDefault(); e.stopImmediatePropagation(); ouvrir(k, a); }, true));
  $('[data-visionneuse-fermer]', v).addEventListener('click', fermer);
  $('[data-visionneuse-prec]', v).addEventListener('click', () => montrer(i - 1));
  $('[data-visionneuse-suiv]', v).addEventListener('click', () => montrer(i + 1));
  v.addEventListener('click', (e) => { if (e.target === v || e.target.classList.contains('visionneuse-scene')) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (v.hidden) return;
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowLeft') montrer(i - 1);
    else if (e.key === 'ArrowRight') montrer(i + 1);
    else if (e.key === 'Tab') {
      const f = $$('button', v); const p = f[0], d = f[f.length - 1];
      if (e.shiftKey && document.activeElement === p) { e.preventDefault(); d.focus(); }
      else if (!e.shiftKey && document.activeElement === d) { e.preventDefault(); p.focus(); }
    }
  });
  let x0 = null;
  v.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) montrer(i + (dx < 0 ? 1 : -1)); x0 = null; });
  const h = location.hash.slice(1);
  const k = liens.findIndex((a) => a.closest('li').id === h);
  if (k >= 0) quand('pret', () => ouvrir(k));
}

/* ---------- Contact : demande de devis en quatre étapes, préremplie depuis l'accueil. ---------- */
function devis() {
  const f = $('[data-devis]');
  if (!f) return;
  const etapes = $$('.devis-etape', f), progres = $$('.devis-progres li', f);
  const boite = $('.devis-etapes', f);
  const recap = $('[data-recap]');
  const svg = recap && $('svg', recap);
  const params = new URLSearchParams(location.search);
  const postesParam = (params.get('postes') || '').split(',').filter((p) => COUCHES.includes(p));
  if (postesParam.length) $$('input[name="poste"]', f).forEach((c) => { c.checked = postesParam.includes(c.value); });
  const tous = $('input[name="complete"]', f);
  const cases = $$('input[name="poste"]', f);
  const syncTous = () => { tous.checked = cases.every((c) => c.checked); };
  tous.addEventListener('change', () => { cases.forEach((c) => { c.checked = tous.checked; }); majRecap(); });
  cases.forEach((c) => c.addEventListener('change', syncTous));
  syncTous();
  let n = 0;
  const vide = recap ? recap.dataset.vide : '';
  function majRecap() {
    if (!recap) return;
    const type = $('input[name="type"]:checked', f);
    const postes = cases.filter((c) => c.checked);
    const lieu = [$('#d-cp', f).value.trim(), $('#d-commune', f).value.trim()].filter(Boolean).join(' ');
    const archi = $('input[name="architecte"]:checked', f);
    const delai = $('#d-delai', f);
    const set = (k, v) => { const d = $(`[data-recap-${k}]`, recap); if (d) d.textContent = v || vide; };
    set('type', type && type.nextElementSibling.textContent.trim());
    set('postes', postes.length === cases.length ? 'Mission complète' : postes.map((c) => c.nextElementSibling.textContent.trim()).join(', '));
    set('lieu', lieu);
    set('architecte', archi && archi.nextElementSibling.textContent.trim());
    set('delai', delai.value ? delai.options[delai.selectedIndex].text : '');
    allumer(svg, postes.map((c) => c.value));
  }
  const valider = (k) => {
    let ok = true, premier = null;
    $$('input[required], select[required], textarea[required]', etapes[k]).forEach((c) => {
      const groupe = c.type === 'radio' ? $$(`input[name="${c.name}"]`, etapes[k]).some((r) => r.checked) : (c.value || '').trim() !== '';
      const id = 'erreur-' + (c.type === 'radio' ? c.name : c.id);
      let p = document.getElementById(id);
      if (!groupe) {
        ok = false; premier = premier || c;
        if (!p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); (c.closest('.champ') || c.closest('fieldset')).appendChild(p); }
        p.textContent = 'Ce choix est à faire.'; c.setAttribute('aria-describedby', id);
      } else if (p) p.textContent = '';
    });
    if (k === 1 && !cases.some((c) => c.checked)) {
      ok = false; premier = premier || cases[0];
      let p = document.getElementById('erreur-postes');
      if (!p) { p = document.createElement('p'); p.id = 'erreur-postes'; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); etapes[1].appendChild(p); }
      p.textContent = 'Choisissez au moins un poste.';
    } else if (k === 1) { const p = document.getElementById('erreur-postes'); if (p) p.textContent = ''; }
    if (premier) premier.focus();
    return ok;
  };
  const aller = (k, focus = true) => {
    const avant = boite.offsetHeight;
    n = k;
    etapes.forEach((e, j) => e.classList.toggle('actif', j === k));
    progres.forEach((p, j) => { p.classList.toggle('actif', j === k); p.classList.toggle('fait', j < k); p.toggleAttribute('aria-current', j === k); });
    const prec = $('[data-devis-precedent]', f), suiv = $('[data-devis-suivant]', f);
    prec.hidden = k === 0; suiv.hidden = k === etapes.length - 1;
    if (gsap && focus) { const apres = boite.offsetHeight; gsap.fromTo(boite, { height: avant }, { height: apres, duration: 0.4, ease: 'power2.out', clearProps: 'height' }); }
    if (focus) { const l = $('legend', etapes[k]); l.setAttribute('tabindex', '-1'); l.focus({ preventScroll: true }); }
  };
  f.addEventListener('click', (e) => {
    const b = e.target.closest('[data-devis-suivant], [data-devis-precedent]');
    if (!b) return;
    if (b.hasAttribute('data-devis-suivant')) { if (valider(n)) aller(Math.min(etapes.length - 1, n + 1)); }
    else aller(Math.max(0, n - 1));
  });
  f.addEventListener('input', majRecap);
  f.addEventListener('change', majRecap);
  aller(0, false);
  majRecap();
}

/* ---------- Intro et arrivées. ---------- */
let entreeCarte = null, entreePlein = null, entreeNumero = null;

function entreeHero(tl, t0) {
  if ($('.hero-l')) {
    tl.set('.titre--hero', { opacity: 1 }, 0);
    tl.fromTo('.hero-l', { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' }, t0);
  }
  if ($('.trace')) tl.fromTo('.trace', { opacity: 0, xPercent: 18, x: 0 }, { opacity: 1, xPercent: 0, x: 0, duration: 0.9, stagger: -0.1, ease: 'power2.out' }, t0 + 0.05);
  if ($('.ouv-entree')) tl.fromTo('.ouv-entree', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, t0 + 0.15);
  /* La photo d'ouverture se resserre lentement après l'intro (hors timeline : l'intro reste sous 3 s). */
  const photo = $('.ouv-media img');
  if (photo) tl.call(() => gsap.fromTo(photo, { scale: 1.07 }, { scale: 1, duration: 6, ease: 'power1.out' }), null, t0);
  if (entreeCarte) entreeCarte(tl, t0);
  if (entreePlein) entreePlein(tl, t0 - 0.05);
  if (entreeNumero) entreeNumero(tl, t0 + 0.1);
}

demarrer({
  preparer() {
    maisonOuverture();
    chantier();
    mission();
    couches();
    entreeCarte = carteChantiers();
    entreePlein = maisonPlein();
    entreeNumero = numero();
    visionneuse();
    devis();
  },
  /* Intro (2,3 s) : les maisons du logo apparaissent l'une après l'autre (la maison se tourne vers vous),
     le nom s'écrit RENOVA·TECH, puis la maison pleine glisse jusqu'à l'objet de la page et s'ouvre sur lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const p = '.ouverture-panneau';
    tl.fromTo(`${p} .marque-maison--1, ${p} .marque-maison--2, ${p} .marque-maison--3`, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.45, stagger: 0.12 }, 0.05)
      .fromTo(`${p} .ouverture-objet`, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.4 }, 0.38)
      .fromTo(`${p} .ouverture-renova`, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45 }, 0.45)
      .fromTo(`${p} .ouverture-tech`, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45 }, 0.55)
      .fromTo(`${p} .ouverture-ligne`, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.65)
      .to(`${p} .marque-maison, ${p} .ouverture-nom, ${p} .ouverture-ligne`, { opacity: 0, duration: 0.25, ease: 'power1.in' }, 0.85);
    versObjet(tl, { a: 0.9, duree: 0.5, ouverture: 0.8 });
    entreeHero(tl, 1.45);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.titre--hero', { opacity: 1 });
    gsap.set('.hero-l', { yPercent: 0, y: 0 });
    gsap.set('.trace', { opacity: 1, xPercent: 0 });
    gsap.set('.ouv-entree', { y: 0, opacity: 1 });
    gsap.set('.ouv-media img', { scale: 1 });
    gsap.set('[data-effet="numero"] span', { yPercent: 0, opacity: 1 });
    gsap.set('[data-effet="maison-plein"]', { clipPath: 'polygon(50% -30%, 130% 0%, 130% 100%, -30% 100%, -30% 0%)' });
    carteFinale();
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    entreeHero(tl, 0.15);
  },
});
