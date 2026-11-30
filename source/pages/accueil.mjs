/* Accueil de Renovatech : direction « Les couches ».
   Ouverture : la photo du client dans la maison du logo ; quatre chantiers ; le chantier couche par couche (scène collante) ;
   avec votre architecte ; Une Brique dans le Ventre ; composer sa mission ; appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, schemaMaison, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'bois-solaire-1280.webp' };

const projets = ['renovation', 'extension', 'construction'];

export default (c) => {
  const t = c.site.contact;
  const ch = Object.fromEntries(c.donnees.chantiers.map((x) => [x.id, x]));
  const carte = (x, { taille = '', sizes = '(max-width: 760px) 100vw, 40vw', extra = '' } = {}) => html`<article class="chantier ${taille}" data-fx="vitesse" data-fx-force="2">
    ${c.media({ nom: x.image, alt: c.donnees.galerie.find((g) => g.image === x.image).alt, cadrage: x.cadrage, classe: 'chantier-media', sizes, attrs: 'data-anime="rideau"' })}
    ${extra}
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
    <div class="ouv-maison" data-effet="maison-ouverture">
      <svg class="ouv-traces" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" data-superpose>
        <path class="trace trace--1" d="M2 0 L33 32 L33 114 L-24 100 L-24 31 Z"/>
        <path class="trace trace--2" d="M18 0 L57 32 L57 109 L-16 100 L-16 31 Z"/>
        <path class="trace trace--3" d="M35 0 L80 32 L80 104 L-8 100 L-8 31 Z"/>
      </svg>
      <div class="ouv-cadre" data-iris-centre>
        ${c.media({ nom: 'bois-solaire', alt: c.s('accueil.hero.alt'), cadrage: '50% 46%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 92vw, 46vw' })}
      </div>
    </div>
  </div>
</section>

<section class="section chantiers" id="chantiers">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre" data-anime>${c.t('accueil.chantiers.surtitre')}</p>
      ${titre(c, 2, 'accueil.chantiers.titreFin', 'accueil.chantiers.titreGras')}
      <p class="section-texte" data-anime>${c.t('accueil.chantiers.texte')}</p>
    </div>
    <div class="chantiers-grille">
      ${carte(ch.kortenberg, { taille: 'chantier--grand', sizes: '(max-width: 760px) 100vw, 58vw' })}
      ${carte(ch.villers, { taille: 'chantier--moyen' })}
      ${carte(ch.gembloux, { taille: 'chantier--moyen' })}
      ${carte(ch.thorembais, { taille: 'chantier--petit', sizes: '(max-width: 760px) 40vw, 18vw', extra: html`<svg class="boucles" viewBox="0 0 240 160" aria-hidden="true" data-fx="trace"><path d="M20 140 V30 H220 V50 H40 V70 H220 V90 H40 V110 H220 V130 H40 V140" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>` })}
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
        <ol class="couches-etapes" aria-label="${c.s('accueil.couches.region')}">
          ${c.donnees.couches.map((x, i) => html`<li data-etape="${x.id}"><span class="etape-num" aria-hidden="true">${i + 1}</span>${x.nom}</li>`)}
        </ol>
        <p class="couches-lien masque-ecran-bas">${c.lien('savoir-faire', { classe: 'lien-fleche', texte: c.t('accueil.couches.plus') })}</p>
      </div>
      <div class="couches-schema">${schemaMaison({ label: c.s('accueil.couches.region') })}</div>
      <ol class="couches-photos">
        ${c.donnees.couches.map((x, i) => html`<li class="couche-carte" data-couche-carte="${x.id}" style="--i:${i}">
          ${c.media({ nom: x.image, alt: x.alt, classe: 'couche-media', sizes: '(max-width: 760px) 92vw, 28vw' })}
          <div class="couche-texte"><h3><span class="etape-num" aria-hidden="true">${i + 1}</span> ${x.nom}</h3><p>${x.texte}</p></div>
        </li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="section architecte fond-foret" id="architecte">
  <div class="conteneur architecte-grille">
    <div class="architecte-texte">
      <p class="surtitre" data-anime>${c.t('accueil.architecte.surtitre')}</p>
      ${titre(c, 2, 'accueil.architecte.titreFin', 'accueil.architecte.titreGras', { classe: 'titre--clair' })}
      <p data-anime>${c.t('accueil.architecte.texte')}</p>
      <blockquote class="citation" data-anime><p>${c.t('accueil.architecte.citation')}</p><footer>Renovatech</footer></blockquote>
    </div>
    ${c.media({ nom: 'grok/architecte', alt: 'Niveau laser projetant une ligne verte sur un mur fraîchement enduit, plans roulés sur un tréteau', classe: 'architecte-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  </div>
  <div class="conteneur trio">
    <svg class="trio-ligne" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M40 20 H960" fill="none" stroke="currentColor" stroke-width="2"/></svg>
    <ol class="trio-liste" data-anime="cascade">
      <li><span class="trio-point" aria-hidden="true"></span><h3>${c.t('accueil.architecte.vous')}</h3><p>${c.t('accueil.architecte.vousTexte')}</p></li>
      <li><span class="trio-point" aria-hidden="true"></span><h3>${c.t('accueil.architecte.archi')}</h3><p>${c.t('accueil.architecte.archiTexte')}</p></li>
      <li><span class="trio-point trio-point--nous" aria-hidden="true"></span><h3>${c.t('accueil.architecte.nous')}</h3><p>${c.t('accueil.architecte.nousTexte')}</p></li>
    </ol>
    <p class="trio-suite" data-anime>${c.lien('entreprise', { classe: 'lien-fleche lien-fleche--clair', texte: c.t('accueil.architecte.lien') })}</p>
  </div>
</section>

<section class="section media-tv" id="television">
  <div class="mots-geants" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee data-texte="${c.s('accueil.media.ruban')} ${c.s('accueil.media.ruban')}"></p>
  </div>
  <div class="conteneur media-grille">
    ${c.media({ nom: 'brique-ventre', alt: 'Tournage de l\'émission Une Brique dans le Ventre dans un salon rénové, logo de l\'émission à droite', classe: 'media-vignette', ratio: '431 / 313', sizes: '(max-width: 760px) 92vw, 431px', attrs: 'data-fx="zoom"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.media.surtitre')}</p>
      <h2 class="titre titre--moyen" data-anime="lignes"><span class="t-fin">${c.t('accueil.media.titre')}</span></h2>
      <p data-anime>${c.t('accueil.media.texte')}</p>
      <p data-anime><a class="lien-fleche" href="${c.site.rtbf}" target="_blank" rel="noopener">${c.t('accueil.media.lien')}<span class="visuellement-cache"> (${c.t('commun.nouvelOnglet')})</span></a></p>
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
    <form class="mission-outil" data-grille="manipuler retour" data-mission action="${c.url('contact', 'devis')}" method="get" data-anime>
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

${appelFinal(c)}
`;
};
