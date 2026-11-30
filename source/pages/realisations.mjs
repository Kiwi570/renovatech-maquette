/* Réalisations (v2) : la carte des chantiers reste à l'écran (colonne collante sur ordinateur) pendant que les
   chantiers défilent à côté ; le chantier lu s'allume sur la carte, toucher un nom y mène. Puis les autres photos
   de chantier dans une visionneuse (chaque photo a son lien), et l'appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'kortenberg-1600.webp' };

/* Projection simple (équirectangulaire à la latitude du Brabant) : 1° de longitude ≈ 70,3 km, 1° de latitude ≈ 111 km. */
const SIEGE = { id: 'bruxelles', lat: 50.8466, lon: 4.4300 };
const PX_KM = 21;
const proj = (p) => ({ x: Math.round(150 + (p.lon - 4.43) * 70.3 * PX_KM), y: Math.round(120 + (50.8833 - p.lat) * 111 * PX_KM) });
const EXTRAS = ['bois-solaire', 'facade-blanche', 'coursive'];

export default (c) => {
  const lieux = c.donnees.chantiers;
  const s = proj(SIEGE);
  const nomCouche = Object.fromEntries(c.donnees.couches.map((x) => [x.id, x.nom]));
  const alt = (img) => c.donnees.galerie.find((g) => g.image === img).alt;
  const pc = (v) => (v / 10).toFixed(1);
  const place = {
    kortenberg: (p) => `left:${pc(p.x + 30)}%;top:${pc(p.y)}%`,
    villers: (p) => `right:${pc(1000 - p.x + 30)}%;top:${pc(p.y)}%`,
    thorembais: (p) => `right:${pc(1000 - p.x + 30)}%;top:${pc(p.y)}%`,
    gembloux: (p) => `left:${pc(p.x + 30)}%;top:${pc(p.y)}%`,
  };
  const galerie = c.donnees.galerie.filter((g) => EXTRAS.includes(g.id));
  return html`
<section class="rc" id="debut">
  <div class="conteneur rc-grille">
    <div class="rc-tete ouv-page">
      <p class="surtitre ouv-entree">${c.t('pages.realisations.nav')}</p>
      ${titre(c, 1, 'realisations.titreFin', 'realisations.titreGras')}
      <p class="ouv-page-texte" data-anime>${c.t('realisations.texte')}</p>
      <p class="ouv-page-actions" data-anime>
        <a class="bouton" href="${c.url('contact', 'devis')}" data-libelle="${c.libelle('contact')}" data-action-principale>${c.t('commun.actionEntete')}</a>
        <span class="info-cle" data-info-cle>${c.t('realisations.info')}</span>
      </p>
    </div>
    <div class="rc-carte">
      <figure class="carte-chantiers" data-effet="carte-chantiers" data-iris-centre data-visuel>
        <div class="carte-boite">
          <svg viewBox="0 0 1000 1000" role="img" aria-label="${c.s('realisations.carte')}">
            <g aria-hidden="true">${[100, 300, 500, 700, 900].map((v) => html`<path class="carte-grille-l" d="M${v} 40 V960 M40 ${v} H960"/>`)}</g>
            ${lieux.map((l) => { const p = proj(l); return html`<path class="carte-route" data-route="${l.id}" pathLength="1000" d="M${s.x} ${s.y} L${p.x} ${p.y}"/>`; })}
            <g class="carte-lieu" data-repere><circle class="carte-halo" cx="${s.x}" cy="${s.y}" r="24"/><path class="carte-point carte-point--siege" d="M${s.x} ${s.y - 18} L${s.x + 14} ${s.y - 6} L${s.x + 14} ${s.y + 14} L${s.x - 14} ${s.y + 14} L${s.x - 14} ${s.y - 6} Z"/></g>
            ${lieux.map((l) => { const p = proj(l); return html`<g class="carte-lieu" data-point="${l.id}" data-repere><circle class="carte-halo" cx="${p.x}" cy="${p.y}" r="22"/><circle class="carte-point" cx="${p.x}" cy="${p.y}" r="10"/></g>`; })}
            <g aria-hidden="true"><path class="carte-echelle" d="M740 70 H${740 + 10 * PX_KM} M740 60 V80 M${740 + 10 * PX_KM} 60 V80"/></g>
          </svg>
          <p class="carte-etiquette carte-lieu" style="left:${pc(s.x)}%;top:${pc(s.y + 30)}%"><strong>${c.t('realisations.siege')}</strong></p>
          ${lieux.map((l) => html`<a class="carte-etiquette carte-lieu carte-lien" href="#${l.id}" data-carte-lien="${l.id}" style="${place[l.id](proj(l))}"><strong>${l.lieu}</strong></a>`)}
          <p class="carte-etiquette carte-echelle-texte" style="left:${pc(740 + 5 * PX_KM)}%;top:8.6%" aria-hidden="true">10 km</p>
        </div>
        <figcaption class="carte-note">${c.t('realisations.carteNote')}</figcaption>
      </figure>
    </div>
    <ol class="rc-chantiers">
      ${lieux.map((l, i) => html`<li class="chapitre" id="${l.id}" data-chantier="${l.id}">
        ${l.id === 'thorembais'
          ? html`<div class="thorembais-duo">
              <figure class="thorembais-trace" data-effet="boucles" data-visuel><svg class="boucles" viewBox="0 0 240 160" role="img" aria-label="${c.s('realisations.thorembaisNote')}"><path pathLength="1" d="M20 140 V30 H220 V50 H40 V70 H220 V90 H40 V110 H220 V130 H40 V140" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption class="legende">${c.t('realisations.thorembaisNote')}</figcaption></figure>
              ${c.media({ nom: l.image, alt: alt(l.image), cadrage: l.cadrage, classe: 'chapitre-media chapitre-media--portrait', ratio: '3 / 4', sizes: '(max-width: 760px) 40vw, 200px', attrs: 'data-anime="rideau"' })}
            </div>`
          : c.media({ nom: l.image, alt: alt(l.image), cadrage: l.cadrage, classe: `chapitre-media${l.id === 'kortenberg' ? '' : ' chapitre-media--moyen'}`, sizes: '(max-width: 760px) 100vw, 46vw', attrs: i % 2 ? 'data-anime="rideau"' : 'data-fx="parallaxe" data-fx-force="8"' })}
        <div class="chapitre-texte">
          <p class="surtitre">${c.t('realisations.chapitre')} · ${String(i + 1)}/${String(lieux.length)}</p>
          <h2 class="chapitre-lieu" data-anime="lettres">${l.lieu}</h2>
          <p class="chapitre-type">${l.type}</p>
          <p class="visuellement-cache">${c.t('realisations.couches')}</p>
          <ul class="chapitre-couches">${l.couches.map((k) => html`<li>${nomCouche[k]}</li>`)}</ul>
        </div>
      </li>`)}
    </ol>
  </div>
</section>

<section class="section fond-blanc photos" id="photos">
  <div class="conteneur">
    <div class="section-tete">
      ${titre(c, 2, 'realisations.galerieTitreFin', 'realisations.galerieTitreGras')}
      <p data-anime>${c.t('realisations.galerieTexte')}</p>
    </div>
    <ul class="galerie-chantiers">
      ${galerie.map((g) => html`<li id="photo-${g.id}">
        <a href="#photo-${g.id}" data-photo data-sans-transition data-grande="/assets/images/${g.image}-${g.image === 'bois-solaire' ? '1280' : '800'}.webp" data-alt="${g.alt}" data-titre="${g.titre}" aria-label="${c.s('realisations.ouvrir')} : ${g.titre}">
          ${c.media({ nom: g.image, alt: '', cadrage: g.cadrage, sizes: '(max-width: 760px) 50vw, 30vw', attrs: 'data-anime="rideau"' })}
          <p>${g.titre}</p>
        </a>
      </li>`)}
    </ul>
  </div>
</section>
<div class="visionneuse" data-visionneuse data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('realisations.visionneuse')}" hidden>
  <div class="visionneuse-scene"><img src="/assets/images/bois-solaire-1280.webp" alt=""></div>
  <div class="visionneuse-barre">
    <p data-visionneuse-titre></p>
    <div class="visionneuse-boutons">
      <button type="button" data-visionneuse-prec>${c.t('realisations.precedente')}</button>
      <button type="button" data-visionneuse-suiv>${c.t('realisations.suivante')}</button>
      <button type="button" data-visionneuse-fermer>${c.t('commun.fermer')}</button>
    </div>
  </div>
</div>

${appelFinal(c)}
`;
};
