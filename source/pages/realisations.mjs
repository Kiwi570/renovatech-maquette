/* Réalisations : ouverture sur la carte des quatre chantiers (effet « carte-chantiers »), un chapitre par chantier,
   les photos des chantiers dans une visionneuse (chaque photo a son lien), appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'kortenberg-1600.webp' };

/* Projection simple (équirectangulaire à la latitude du Brabant) : 1° de longitude ≈ 70,3 km, 1° de latitude ≈ 111 km. */
const SIEGE = { id: 'bruxelles', lat: 50.8466, lon: 4.4300 };
const PX_KM = 21;
const proj = (p) => ({ x: Math.round(150 + (p.lon - 4.43) * 70.3 * PX_KM), y: Math.round(120 + (50.8833 - p.lat) * 111 * PX_KM) });

export default (c) => {
  const lieux = c.donnees.chantiers;
  const s = proj(SIEGE);
  const nomCouche = Object.fromEntries(c.donnees.couches.map((x) => [x.id, x.nom]));
  /* Place de chaque étiquette autour de son point (en % de la carte), sans recouvrir un autre point. */
  const pc = (v) => (v / 10).toFixed(1);
  const place = {
    kortenberg: (p) => `left:${pc(p.x + 36)}%;top:${pc(p.y - 22)}%`,
    villers: (p) => `right:${pc(1000 - p.x + 36)}%;top:${pc(p.y - 22)}%`,
    thorembais: (p) => `left:${pc(p.x + 36)}%;top:${pc(p.y - 22)}%`,
    gembloux: (p) => `left:${pc(p.x + 36)}%;top:${pc(p.y - 22)}%`,
  };
  return html`
<section class="ouv-page ouv-carte" id="debut">
  <div class="conteneur ouv-carte-grille">
    <div>
      <p class="surtitre ouv-entree">${c.t('pages.realisations.nav')}</p>
      ${titre(c, 1, 'realisations.titreFin', 'realisations.titreGras')}
      <p class="ouv-page-texte" data-anime>${c.t('realisations.texte')}</p>
      <p class="ouv-page-actions" data-anime>
        <a class="bouton" href="${c.url('contact', 'devis')}" data-libelle="${c.libelle('contact')}" data-action-principale>${c.t('commun.actionEntete')}</a>
        <span class="info-cle" data-info-cle>${c.t('realisations.info')}</span>
      </p>
    </div>
    <figure class="carte-chantiers" data-effet="carte-chantiers" data-iris-centre data-visuel>
      <div class="carte-boite">
        <svg viewBox="0 0 1000 1000" role="img" aria-label="${c.s('realisations.carte')}">
          <g aria-hidden="true">${[100, 300, 500, 700, 900].map((v) => html`<path class="carte-grille-l" d="M${v} 40 V960 M40 ${v} H960"/>`)}</g>
          ${lieux.map((l) => { const p = proj(l); return html`<path class="carte-route" pathLength="1000" d="M${s.x} ${s.y} L${p.x} ${p.y}"/>`; })}
          <g class="carte-lieu" data-repere><circle class="carte-halo" cx="${s.x}" cy="${s.y}" r="24"/><path class="carte-point carte-point--siege" d="M${s.x} ${s.y - 18} L${s.x + 14} ${s.y - 6} L${s.x + 14} ${s.y + 14} L${s.x - 14} ${s.y + 14} L${s.x - 14} ${s.y - 6} Z"/></g>
          ${lieux.map((l) => { const p = proj(l); return html`<g class="carte-lieu" data-repere><circle class="carte-halo" cx="${p.x}" cy="${p.y}" r="20"/><circle class="carte-point" cx="${p.x}" cy="${p.y}" r="9"/></g>`; })}
          <g aria-hidden="true"><path class="carte-echelle" d="M740 70 H${740 + 10 * PX_KM} M740 60 V80 M${740 + 10 * PX_KM} 60 V80"/></g>
        </svg>
        <p class="carte-etiquette carte-lieu" style="left:${(s.x / 10).toFixed(1)}%;top:${((s.y + 30) / 10).toFixed(1)}%"><strong>${c.t('realisations.siege')}</strong></p>
        ${lieux.map((l) => { const p = proj(l); const pos = place[l.id](p); return html`<p class="carte-etiquette carte-lieu" style="${pos}"><strong>${l.lieu}</strong></p>`; })}
        <p class="carte-etiquette carte-echelle-texte" style="left:${((740 + 5 * PX_KM) / 10).toFixed(1)}%;top:8.6%" aria-hidden="true">10 km</p>
      </div>
      <figcaption class="carte-note">${c.t('realisations.carteNote')}</figcaption>
    </figure>
  </div>
</section>

${lieux.map((l, i) => html`<section class="chapitre" id="${l.id}">
  <div class="conteneur chapitre-grille">
    <div class="chapitre-media-bloc">
      ${l.id === 'thorembais'
        ? html`<div class="thorembais-duo">
            ${c.media({ nom: l.image, alt: c.donnees.galerie.find((g) => g.image === l.image).alt, cadrage: l.cadrage, classe: 'chapitre-media chapitre-media--portrait', ratio: '3 / 4', sizes: '(max-width: 760px) 45vw, 22vw', attrs: 'data-anime="rideau"' })}
            <figure class="thorembais-schema" data-visuel><svg class="boucles" viewBox="0 0 240 160" role="img" aria-label="${c.s('realisations.thorembaisNote')}" data-fx="trace"><path d="M20 140 V30 H220 V50 H40 V70 H220 V90 H40 V110 H220 V130 H40 V140" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption class="legende">${c.t('realisations.thorembaisNote')}</figcaption></figure>
          </div>`
        : c.media({ nom: l.image, alt: c.donnees.galerie.find((g) => g.image === l.image).alt, cadrage: l.cadrage, classe: `chapitre-media${l.id === 'kortenberg' ? '' : ' chapitre-media--moyen'}`, sizes: '(max-width: 760px) 100vw, 58vw', attrs: i % 2 ? 'data-anime="rideau"' : 'data-fx="parallaxe" data-fx-force="8"' })}
    </div>
    <div>
      <p class="surtitre" data-anime>${c.t('realisations.chapitre')} · ${String(i + 1)}/${String(lieux.length)}</p>
      <h2 class="chapitre-lieu" data-anime="lettres">${l.lieu}</h2>
      <p class="chapitre-type" data-anime>${l.type}</p>
      <p class="visuellement-cache">${c.t('realisations.couches')}</p>
      <ul class="chapitre-couches" data-anime="cascade">${l.couches.map((k) => html`<li>${nomCouche[k]}</li>`)}</ul>
    </div>
  </div>
</section>`)}

<section class="section fond-blanc photos" id="photos">
  <div class="conteneur">
    <div class="section-tete">
      ${titre(c, 2, 'realisations.galerieTitreFin', 'realisations.galerieTitreGras')}
      <p data-anime>${c.t('realisations.galerieTexte')}</p>
    </div>
    <ul class="galerie-chantiers">
      ${c.donnees.galerie.map((g) => html`<li id="photo-${g.id}">
        <a href="#photo-${g.id}" data-photo data-sans-transition data-grande="/assets/images/${g.image}-${g.image === 'thorembais' ? '640' : g.image === 'facade-blanche' || g.image === 'coursive' ? '800' : g.image === 'bois-solaire' ? '1280' : '1600'}.webp" data-alt="${g.alt}" data-titre="${g.titre}" aria-label="${c.s('realisations.ouvrir')} : ${g.titre}">
          ${c.media({ nom: g.image, alt: '', cadrage: g.cadrage, sizes: '(max-width: 760px) 50vw, 25vw', attrs: 'data-anime="rideau"' })}
          <p>${g.titre}</p>
        </a>
      </li>`)}
    </ul>
  </div>
</section>
<div class="visionneuse" data-visionneuse data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('realisations.visionneuse')}" hidden>
  <div class="visionneuse-scene"><img src="/assets/images/kortenberg-1600.webp" alt=""></div>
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
