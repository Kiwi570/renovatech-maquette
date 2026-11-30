/* Savoir-faire : ouverture plein cadre (l'image s'ouvre depuis la maison, effet « maison-plein »),
   trois façons de construire, les cinq couches, mission complète ou partielle, tradition et méthodes nouvelles,
   environnement, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, schemaMaison, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'savoir-faire', fichier: 'savoir-faire', imagePartage: 'grok/savoir-faire-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv-plein ouv-page" id="debut">
  ${c.media({ nom: 'grok/savoir-faire-ouverture', alt: 'Rez-de-chaussée d\'une maison en briques ouvert en un seul volume, nouvelle poutre et solives', priorite: true, classe: 'ouv-plein-media', sizes: '100vw', attrs: 'data-effet="maison-plein" data-iris-centre' })}
  <div class="conteneur">
    <p class="surtitre ouv-entree">${c.t('savoir.surtitre')}</p>
    ${titre(c, 1, 'savoir.titreFin', 'savoir.titreGras', { classe: 'titre--clair' })}
    <p class="ouv-page-texte" data-anime>${c.t('savoir.texte')}</p>
    <p class="ouv-page-actions" data-anime>
      <a class="bouton bouton--pousse" href="${c.url('contact', 'devis')}" data-libelle="${c.libelle('contact')}" data-action-principale>${c.t('commun.actionEntete')}</a>
      <span class="info-cle" data-info-cle>${c.t('savoir.info')}</span>
    </p>
  </div>
</section>

<section class="section projets" id="projets">
  <div class="conteneur">
    <div class="section-tete">${titre(c, 2, 'savoir.projetsTitreFin', 'savoir.projetsTitreGras')}</div>
    <div class="projets-grille">
      <article class="projet" data-fx="vitesse" data-fx-force="2">
        ${c.media({ nom: 'kortenberg', alt: 'Villa blanche à colombages et toit de tuiles rouges, vue depuis la pelouse du jardin', cadrage: '57% 50%', sizes: '(max-width: 760px) 100vw, 32vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t('projets.renovation')}</h3><p>${c.t('savoir.renovationTexte')}</p><p class="legende">${c.t('savoir.renovationLegende')}</p>
      </article>
      <article class="projet" data-fx="vitesse" data-fx-force="2">
        ${c.media({ nom: 'bois-solaire', alt: 'Volume en bardage bois et panneaux solaires sur un socle en pierre, posé contre une maison blanche', cadrage: '50% 46%', sizes: '(max-width: 760px) 100vw, 32vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t('projets.extension')}</h3><p>${c.t('savoir.extensionTexte')}</p><p class="legende">${c.t('savoir.extensionLegende')}</p>
      </article>
      <article class="projet" data-fx="vitesse" data-fx-force="2">
        ${c.media({ nom: 'villers', alt: 'Façade et toiture en bardage de bois rouge, fenêtres de toit, échafaudage encore en place', cadrage: '50% 48%', sizes: '(max-width: 760px) 100vw, 32vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t('projets.construction')}</h3><p>${c.t('savoir.constructionTexte')}</p><p class="legende">${c.t('savoir.constructionLegende')}</p>
      </article>
    </div>
  </div>
</section>

<section class="section fond-blanc" id="couches">
  <div class="conteneur">
    <div class="section-tete">${titre(c, 2, 'savoir.couchesTitreFin', 'savoir.couchesTitreGras')}</div>
    <ol class="couches-grille-page">
      ${c.donnees.couches.map((x, i) => html`<li id="${x.id}">
        ${c.media({ nom: x.image, alt: x.alt, sizes: '(max-width: 420px) 100vw, (max-width: 760px) 50vw, 20vw', attrs: i % 2 ? 'data-fx="zoom"' : 'data-anime="rideau"' })}
        <h3><span class="etape-num" aria-hidden="true">${i + 1}</span> ${x.nom}</h3>
        <p>${x.texte}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="section" id="mission">
  <div class="conteneur">
    <div class="section-tete">${titre(c, 2, 'savoir.missionTitreFin', 'savoir.missionTitreGras')}</div>
    <div class="duo">
      <div class="duo-carte duo-carte--fonce" data-fx="vitesse" data-fx-force="2">
        ${schemaMaison({ label: c.s('savoir.completeTitre'), classe: 'schema--complet' })}
        <h3>${c.t('savoir.completeTitre')}</h3><p>${c.t('savoir.completeTexte')}</p>
      </div>
      <div class="duo-carte" data-fx="vitesse" data-fx-force="2">
        ${schemaMaison({ label: c.s('savoir.partielleTitre'), classe: 'schema--partiel' })}
        <h3>${c.t('savoir.partielleTitre')}</h3><p>${c.t('savoir.partielleTexte')}</p>
      </div>
    </div>
    <p class="section-suite" data-anime>${c.lien('accueil', { ancre: 'mission', classe: 'lien-fleche', texte: c.t('savoir.missionLien') })}</p>
  </div>
</section>

<section class="section fond-blanc" id="tradition">
  <div class="conteneur bloc-grille">
    ${c.media({ nom: 'grok/tradition', alt: 'Rejointoiement d\'un vieux mur de briques au mortier de chaux', classe: 'bloc-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div>
      ${titre(c, 2, 'savoir.traditionTitreFin', 'savoir.traditionTitreGras')}
      <p data-anime>${c.t('savoir.traditionTexte')}</p>
    </div>
  </div>
</section>

<section class="section fond-foret environnement" id="environnement">
  <div class="mots-geants environnement-mots" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee data-texte="${c.s('savoir.mots')} ${c.s('savoir.mots')} ${c.s('savoir.mots')}"></p>
  </div>
  <div class="conteneur bloc-grille">
    <div>
      ${titre(c, 2, 'savoir.environnementTitreFin', 'savoir.environnementTitreGras', { classe: 'titre--clair' })}
    </div>
    <p data-anime>${c.t('savoir.environnementTexte')}</p>
  </div>
</section>

${appelFinal(c)}
`;
