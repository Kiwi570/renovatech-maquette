/* Accueil de Renovatech (v2) : direction « Les couches ».
   Ouverture : la maison du logo, manipulable (elle se tourne vers le pointeur, ses traces s'écartent) ;
   quatre chantiers et badge RTBF ; la maison éclatée couche par couche (scène collante) ; composer sa mission ;
   avec votre architecte (trois maisons qui se superposent) ; appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, schemaMaison, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'bois-solaire-1280.webp' };

const projets = ['renovation', 'extension', 'construction'];

/* Traces du logo derrière une maison (repère 0 0 100 100 du cadre) : de la plus pâle à la plus forte. */
const traces = (classe, attrs = '') => html`<svg class="${classe}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" data-superpose ${attrs}>
  <path class="trace trace--1" d="M2 0 L33 32 L33 114 L-24 100 L-24 31 Z"/>
  <path class="trace trace--2" d="M18 0 L57 32 L57 109 L-16 100 L-16 31 Z"/>
  <path class="trace trace--3" d="M35 0 L80 32 L80 104 L-8 100 L-8 31 Z"/>
</svg>`;

export default (c) => {
  const t = c.site.contact;
  const ch = Object.fromEntries(c.donnees.chantiers.map((x) => [x.id, x]));
  const alt = (img) => c.donnees.galerie.find((g) => g.image === img).alt;
  const carte = (x, { taille = '', sizes = '(max-width: 760px) 100vw, 40vw' } = {}) => html`<article class="chantier ${taille}" data-fx="vitesse" data-fx-force="2">
    ${c.media({ nom: x.image, alt: alt(x.image), cadrage: x.cadrage, classe: 'chantier-media', sizes, attrs: 'data-anime="rideau"' })}
    <div class="chantier-texte">
      <h3><span class="chantier-lieu">${x.lieu}</span> <span class="chantier-type">${x.type}</span></h3>
      ${c.lien('realisations', { ancre: x.id, classe: 'lien-fleche', texte: html`${c.t('accueil.chantiers.voir')}<span class="visuellement-cache"> : ${x.lieu}</span>` })}
    </div>
  </article>`;

  return html`
<section class="ouv ouv--accueil" id="debut">
  <div class="conteneur ouv-grille">
    <div class="ouv-texte">
      <p class="surtitre ouv-entree">${c.t('accueil.hero.surtitre')}</p>
      <h1 class="titre titre--hero" data-anime="gsap">
        <span class="hero-m"><span class="hero-l t-fin">${c.t('accueil.hero.titre1')}</span></span>
        <span class="hero-m"><span class="hero-l t-gras">${c.t('accueil.hero.titre2')}</span></span>
        <span class="hero-m"><span class="hero-l t-fin">${c.t('accueil.hero.titre3')}</span></span>
      </h1>
      <p class="ouv-intro ouv-entree masque-ecran-tres-bas">${c.t('accueil.hero.texte')}</p>
      <p class="ouv-actions ouv-entree">
        <a class="bouton" href="${c.url('contact', 'devis')}" data-libelle="${c.libelle('contact')}" data-action-principale data-survol="magnetique">${c.t('accueil.hero.action')}</a>
        ${c.lien('realisations', { classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.hero.secondaire') })}
      </p>
      <p class="ouv-info ouv-entree" data-info-cle><span>${c.t('accueil.hero.info')}</span> <a href="tel:${t.telephoneLien}">${t.telephone}</a></p>
    </div>
    <div class="ouv-maison" data-effet="maison-ouverture" data-grille="manipuler" data-souris>
      ${traces('ouv-traces')}
      <div class="ouv-cadre" data-iris-centre>
        ${c.media({ nom: 'bois-solaire', alt: c.s('accueil.hero.alt'), cadrage: '50% 46%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 70vw, 46vw' })}
      </div>
      <p class="ouv-aide" aria-hidden="true"><span class="aide-souris">${c.t('accueil.hero.aideSouris')}</span><span class="aide-doigt">${c.t('accueil.hero.aideDoigt')}</span></p>
    </div>
  </div>
</section>

<section class="section chantiers" id="chantiers">
  <div class="conteneur">
    <div class="chantiers-tete">
      <div class="section-tete">
        <p class="surtitre" data-anime>${c.t('accueil.chantiers.surtitre')}</p>
        ${titre(c, 2, 'accueil.chantiers.titreFin', 'accueil.chantiers.titreGras')}
        <p class="section-texte" data-anime>${c.t('accueil.chantiers.texte')}</p>
      </div>
      <a class="badge-tv" href="${c.site.rtbf}" target="_blank" rel="noopener" data-anime>
        ${c.media({ nom: 'brique-ventre', alt: '', classe: 'badge-tv-media', ratio: '431 / 313', sizes: '120px' })}
        <span class="badge-tv-texte"><strong>${c.t('accueil.media.badge')}</strong><span>${c.t('accueil.media.texte')}</span><span class="lien-fleche">${c.t('accueil.media.lienCourt')}<span class="visuellement-cache"> (${c.t('commun.nouvelOnglet')})</span></span></span>
      </a>
    </div>
    <div class="chantiers-grille">
      ${carte(ch.kortenberg, { taille: 'chantier--grand', sizes: '(max-width: 760px) 100vw, 58vw' })}
      ${carte(ch.villers, { taille: 'chantier--moyen' })}
      ${carte(ch.gembloux, { taille: 'chantier--moyen' })}
      <article class="chantier chantier--thorembais" data-fx="vitesse" data-fx-force="2">
        <figure class="thorembais-trace" data-effet="boucles" data-visuel>
          <svg class="boucles" viewBox="0 0 240 160" role="img" aria-label="${c.s('realisations.thorembaisNote')}"><path pathLength="1" d="M20 140 V30 H220 V50 H40 V70 H220 V90 H40 V110 H220 V130 H40 V140" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </figure>
        ${c.media({ nom: ch.thorembais.image, alt: alt(ch.thorembais.image), cadrage: ch.thorembais.cadrage, classe: 'chantier-media thorembais-vignette', sizes: '(max-width: 760px) 30vw, 120px' })}
        <div class="chantier-texte">
          <h3><span class="chantier-lieu">${ch.thorembais.lieu}</span> <span class="chantier-type">${ch.thorembais.type}</span></h3>
          ${c.lien('realisations', { ancre: 'thorembais', classe: 'lien-fleche', texte: html`${c.t('accueil.chantiers.voir')}<span class="visuellement-cache"> : Thorembais</span>` })}
        </div>
      </article>
    </div>
    <p class="section-suite" data-anime>${c.lien('realisations', { classe: 'bouton bouton--contour', texte: c.t('accueil.chantiers.tout') })}</p>
  </div>
</section>

<section class="couches" id="couches" data-scene>
  <div class="couches-cadre" data-collant>
    <div class="conteneur couches-grille">
      <div class="couches-tete">
        <p class="surtitre" data-anime>${c.t('accueil.couches.surtitre')}</p>
        ${titre(c, 2, 'accueil.couches.titreFin', 'accueil.couches.titreGras')}
        <p class="couches-intro masque-ecran-bas" data-anime>${c.t('accueil.couches.texte')}</p>
      </div>
      <div class="eclatee" data-effet="eclatee" data-grille="scene" aria-hidden="true">
        ${traces('eclatee-traces')}
      </div>
      <ol class="couches-liste" aria-label="${c.s('accueil.couches.region')}">
        ${c.donnees.couches.map((x, i) => html`<li class="couche" data-couche-id="${x.id}" style="--i:${i}">
          ${c.media({ nom: x.image, alt: x.alt, classe: 'plaque', sizes: '(max-width: 900px) 92vw, 40vw' })}
          <div class="couche-texte"><h3><span class="etape-num" aria-hidden="true">${i + 1}</span> ${x.nom}</h3><p>${x.texte}</p></div>
        </li>`)}
      </ol>
      <p class="couches-lien masque-ecran-bas">${c.lien('savoir-faire', { classe: 'lien-fleche', texte: c.t('accueil.couches.plus') })}</p>
    </div>
  </div>
</section>

<section class="section mission fond-blanc" id="mission">
  <div class="conteneur mission-grille">
    <div class="mission-tete">
      <p class="surtitre" data-anime>${c.t('accueil.mission.surtitre')}</p>
      ${titre(c, 2, 'accueil.mission.titreFin', 'accueil.mission.titreGras')}
      <p data-anime>${c.t('accueil.mission.texte')}</p>
    </div>
    <form class="mission-outil" data-grille="retour" data-mission action="${c.url('contact', 'devis')}" method="get" data-anime>
      <fieldset class="choix">
        <legend>${c.t('accueil.mission.projet')}</legend>
        <div class="choix-rangee">${projets.map((p, i) => html`<label class="pastille"><input type="radio" name="type" value="${p}"${i === 0 ? ' checked' : ''}><span>${c.t('projets.' + p)}</span></label>`)}</div>
      </fieldset>
      <fieldset class="choix">
        <legend>${c.t('accueil.mission.postes')}</legend>
        <div class="choix-rangee">${c.donnees.couches.map((x) => html`<label class="pastille pastille--case"><input type="checkbox" name="postes" value="${x.id}" checked><span>${x.nom}</span></label>`)}</div>
      </fieldset>
      <div class="mission-resultat">
        <div class="mission-schema" data-effet="mission">${schemaMaison({ label: c.s('accueil.mission.schema'), classe: 'schema--petit' })}</div>
        <div class="mission-texte" aria-live="polite">
          <p class="mission-nom" data-mission-nom>${c.t('accueil.mission.complete')}</p>
          <p class="mission-detail" data-mission-detail>${c.t('accueil.mission.completeTexte')}</p>
          <button type="submit" class="bouton" data-mission-envoyer>${c.t('accueil.mission.action')}</button>
        </div>
      </div>
    </form>
  </div>
</section>

<section class="section architecte fond-foret" id="architecte">
  <div class="conteneur architecte-grille">
    <div class="architecte-texte">
      <p class="surtitre" data-anime>${c.t('accueil.architecte.surtitre')}</p>
      ${titre(c, 2, 'accueil.architecte.titreFin', 'accueil.architecte.titreGras', { classe: 'titre--clair' })}
      <p data-anime>${c.t('accueil.architecte.texte')}</p>
      <blockquote class="citation" data-anime><p>${c.t('accueil.architecte.citation')}</p><footer>Renovatech</footer></blockquote>
      <p class="trio-suite" data-anime>${c.lien('entreprise', { ancre: 'architectes', classe: 'lien-fleche lien-fleche--clair', texte: c.t('accueil.architecte.lien') })}</p>
    </div>
    <div class="trio" data-trio>
      <div class="trio-maisons" data-effet="trio" data-visuel>
        <button type="button" data-superpose class="trio-maison trio-maison--vous" data-trio-choix="0" aria-pressed="false"><span>${c.t('accueil.architecte.vous')}</span></button>
        <button type="button" data-superpose class="trio-maison trio-maison--archi" data-trio-choix="1" aria-pressed="false"><span>${c.t('accueil.architecte.archi')}</span></button>
        <button type="button" data-superpose class="trio-maison trio-maison--nous" data-trio-choix="2" aria-pressed="true"><span>${c.t('accueil.architecte.nous')}</span></button>
      </div>
      <ol class="trio-liste">
        <li data-trio-role="0"><h3>${c.t('accueil.architecte.vous')}</h3><p>${c.t('accueil.architecte.vousTexte')}</p></li>
        <li data-trio-role="1"><h3>${c.t('accueil.architecte.archi')}</h3><p>${c.t('accueil.architecte.archiTexte')}</p></li>
        <li data-trio-role="2" class="actif"><h3>${c.t('accueil.architecte.nous')}</h3><p>${c.t('accueil.architecte.nousTexte')}</p></li>
      </ol>
    </div>
  </div>
</section>

${appelFinal(c)}
`;
};
