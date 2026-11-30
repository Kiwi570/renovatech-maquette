/* Composants communs à toutes les pages de Renovatech : marque du logo (les maisons qui tournent),
   schéma de la maison en couches, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Les quatre silhouettes du logo, relevées sur le logo du client (repère 0 0 400 800 environ).
   De la plus pâle (à gauche) à la pleine (à droite) : la maison qui se tourne vers vous. */
export const MAISONS = [
  { d: 'M77 0 L155 173 L155 753 L0 466 L0 164 Z', o: 0.16 },
  { d: 'M128 0 L230 168 L230 638 L26 466 L26 164 Z', o: 0.34 },
  { d: 'M177 0 L300 173 L300 531 L53 466 L53 164 Z', o: 0.6 },
  { d: 'M222 0 L360 158 L360 466 L80 466 L80 158 Z', o: 1 },
];

/* Marque complète (quatre maisons). classe : taille et place ; attrs : data-* en plus. */
export function marque({ classe = '', attrs = '', couleur = 'var(--pousse)' } = {}) {
  return html`<svg class="marque ${classe}" viewBox="-4 -4 368 762" aria-hidden="true" focusable="false"${brut(attrs ? ' ' + attrs : '')}>${MAISONS.map((m, i) => html`<path class="marque-maison marque-maison--${i + 1}" d="${m.d}" fill="${couleur}" fill-opacity="${m.o}"/>`)}</svg>`;
}

/* Une seule maison pleine (objet de l'intro qui glisse jusqu'à la page). */
export function maison({ classe = '', attrs = '' } = {}) {
  return html`<svg class="${classe}" viewBox="0 0 280 466" aria-hidden="true" focusable="false"${brut(attrs ? ' ' + attrs : '')}><path d="M142 0 L280 158 L280 466 L0 466 L0 158 Z" fill="currentColor"/></svg>`;
}

/* Titre en deux graisses, comme RENOVA·TECH : un groupe fin, un groupe gras en couleur. */
export function titre(c, niveau, fin, gras, { classe = '', anime = 'lignes', ordre = 'fin-gras' } = {}) {
  const f = html`<span class="t-fin">${c.t(fin)}</span>`;
  const g = html`<span class="t-gras">${c.t(gras)}</span>`;
  const corps = ordre === 'gras-fin' ? html`${g} ${f}` : html`${f} ${g}`;
  const a = anime ? brut(` data-anime="${anime}"`) : '';
  return niveau === 1
    ? html`<h1 class="titre ${classe}"${a}>${corps}</h1>`
    : html`<h2 class="titre ${classe}"${a}>${corps}</h2>`;
}

/* Schéma de la maison en couches (effet « chantier » et outil « mission »).
   Chaque couche porte data-couche : le script l'allume. Dessin lisible tel quel, sans JavaScript. */
export function schemaMaison({ classe = '', attrs = '', label = '' } = {}) {
  return html`<svg class="schema ${classe}" viewBox="0 0 400 420" role="img" aria-label="${label}"${brut(attrs ? ' ' + attrs : '')}>
  <path class="schema-sol" d="M10 392 H390" />
  <g data-couche="gros-oeuvre" class="schema-couche"><path class="schema-plein" d="M70 392 V190 H330 V392 Z M96 392 V214 H304 V392 Z" fill-rule="evenodd"/><path class="schema-trait" d="M40 392 V408 H360 V392 M70 252 H96 M304 252 H330 M70 322 H96 M304 322 H330"/></g>
  <g data-couche="toiture" class="schema-couche"><path class="schema-plein" d="M200 40 L360 190 L330 190 L200 70 L70 190 L40 190 Z"/><path class="schema-trait" d="M200 70 V190 M120 145 H280"/></g>
  <g data-couche="isolation" class="schema-couche"><path class="schema-plein schema-plein--doux" d="M96 214 H110 V392 H96 Z M290 214 H304 V392 H290 Z M200 84 L290 168 L276 168 L200 98 L124 168 L110 168 Z"/></g>
  <g data-couche="techniques" class="schema-couche"><path class="schema-trait schema-trait--fort" d="M128 376 C 150 362, 180 390, 200 376 S 250 362, 272 376 M128 366 C 150 352, 180 380, 200 366 S 250 352, 272 366 M262 300 V236 M262 300 H240 M150 300 V250"/><circle class="schema-plein" cx="262" cy="226" r="10"/></g>
  <g data-couche="parachevement" class="schema-couche"><path class="schema-plein schema-plein--clair" d="M128 236 H178 V296 H128 Z M222 236 H272 V296 H222 Z M178 392 V320 H222 V392 Z"/></g>
</svg>`;
}

/* Appel final, le même composant en fin de chaque page : fond forêt, maisons du logo qui s'empilent. */
export function appelFinal(c, { id = 'appel' } = {}) {
  const t = c.site.contact;
  return html`<section class="appel" id="${id}">
  <div class="conteneur appel-grille">
    <div class="appel-texte">
      ${titre(c, 2, 'commun.appel.titreFin', 'commun.appel.titreGras', { classe: 'titre--clair' })}
      <p data-anime>${c.t('commun.appel.texte')}</p>
      <p class="appel-actions" data-anime>
        <a class="bouton bouton--pousse" href="${c.url('contact', 'devis')}" data-libelle="${c.libelle('contact')}" data-survol="magnetique">${c.t('commun.appel.devis')}</a>
        <a class="bouton bouton--contour" href="tel:${t.telephoneLien}">${c.t('commun.appeler')} ${t.telephone}</a>
        <a class="bouton bouton--contour" href="${t.whatsapp}" target="_blank" rel="noopener" aria-label="${c.s('commun.whatsapp')}, ${c.s('commun.nouvelOnglet')}">${c.t('commun.whatsapp')}</a>
      </p>
    </div>
    <div class="appel-visuel" data-effet="couches" data-grille="fil" data-visuel>${marque({ classe: 'appel-marque' })}</div>
  </div>
</section>`;
}
