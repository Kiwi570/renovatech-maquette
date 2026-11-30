/* L'entreprise : ouverture scindée (titre, plans sur la table), le fondateur, les engagements,
   travailler avec votre architecte, Une Brique dans le Ventre, réseaux, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { titre, marque, schemaMaison, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'entreprise', fichier: 'entreprise', imagePartage: 'grok/entreprise-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv-scindee" id="debut">
  <div class="ouv-scindee-texte">
    <p class="surtitre ouv-entree">${c.t('entreprise.surtitre')}</p>
    ${titre(c, 1, 'entreprise.titreFin', 'entreprise.titreGras', { classe: 'titre-entreprise' })}
    <p class="ouv-page-texte" data-anime>${c.t('entreprise.texte')}</p>
    <p class="ouv-page-actions" data-anime>
      <a class="bouton" href="${c.url('contact', 'devis')}" data-libelle="${c.libelle('contact')}" data-action-principale>${c.t('commun.actionEntete')}</a>
      <span class="info-cle" data-info-cle>${c.t('entreprise.info')}</span>
    </p>
  </div>
  <div class="ouv-scindee-media-bloc">
    ${c.media({ nom: 'grok/entreprise-ouverture', alt: 'Plans d\'architecte déroulés sur une table de chantier, mètre pliant et casque', priorite: true, classe: 'ouv-scindee-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="zoom" data-fx-force="10" data-iris-centre' })}
  </div>
</section>

<section class="section" id="fondateur">
  <div class="conteneur fondateur-grille">
    <div class="fondateur-carte" data-visuel data-fx="vitesse" data-fx-force="2">
      ${marque({ attrs: 'data-effet="couches"' })}
      <p>Renovatech</p>
    </div>
    <div>
      ${titre(c, 2, 'entreprise.fondateurTitreFin', 'entreprise.fondateurTitreGras')}
      <p class="fondateur-role" data-anime>${c.t('entreprise.fondateurRole')}</p>
      <p data-anime>${c.t('entreprise.fondateurTexte')}</p>
      <p data-anime><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>

<section class="section fond-blanc" id="engagements">
  <div class="conteneur">
    <div class="section-tete">${titre(c, 2, 'entreprise.engagementsTitreFin', 'entreprise.engagementsTitreGras')}</div>
    <ul class="engagements" data-anime="cascade">
      <li>${schemaMaison({ label: c.s('entreprise.savoirFaire'), classe: 'schema--complet' })}<h3>${c.t('entreprise.savoirFaire')}</h3><p>${c.t('entreprise.savoirFaireTexte')}</p></li>
      <li><svg class="schema" viewBox="0 0 64 68" aria-hidden="true"><path d="M32 4 C 52 14, 58 36, 32 64 C 6 36, 12 14, 32 4 Z" fill="var(--pousse)"/><path d="M32 18 V60" stroke="var(--vert)" stroke-width="3" fill="none"/></svg><h3>${c.t('entreprise.environnement')}</h3><p>${c.t('entreprise.environnementTexte')}</p></li>
      <li><svg class="schema" viewBox="0 0 64 68" aria-hidden="true"><path d="M6 60 H58 M10 60 V40 H28 V60 M10 50 H28 M19 40 V50 M36 60 V24 L47 12 L58 24 V60 Z" stroke="var(--vert)" stroke-width="3" fill="none" stroke-linejoin="round"/></svg><h3>${c.t('entreprise.methodes')}</h3><p>${c.t('entreprise.methodesTexte')}</p></li>
    </ul>
  </div>
</section>

<section class="section fond-foret" id="architectes">
  <div class="conteneur bloc-grille">
    <div>
      ${titre(c, 2, 'entreprise.architecteTitreFin', 'entreprise.architecteTitreGras', { classe: 'titre--clair' })}
      <div class="architectes-appel" data-anime>
        <h3>${c.t('entreprise.architectesTitre')}</h3>
        <p>${c.t('entreprise.architectesTexte')}</p>
        <p><a class="bouton bouton--pousse" href="${c.url('contact', 'devis', 'profil=architecte')}" data-libelle="${c.libelle('contact')}">${c.t('entreprise.architectesAction')}</a></p>
      </div>
    </div>
    <ol class="etapes-archi" data-anime="cascade">
      <li>${c.t('entreprise.etape1')}</li>
      <li>${c.t('entreprise.etape2')}</li>
      <li>${c.t('entreprise.etape3')}</li>
    </ol>
  </div>
</section>

<section class="section media-tv" id="television">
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

<section class="section fond-blanc" id="reseaux">
  <div class="conteneur bloc-grille">
    <div>
      <h2 class="titre titre--moyen" data-anime="lignes"><span class="t-fin">${c.t('entreprise.reseauxTitre')}</span></h2>
      <p data-anime>${c.t('entreprise.reseauxTexte')}</p>
    </div>
    <ul class="reseaux" data-anime="cascade">${c.site.reseaux.map((r) => html`<li><a class="bouton bouton--contour" href="${r.url}" target="_blank" rel="noopener" aria-label="${r.nom}, ${c.s('commun.nouvelOnglet')}">${r.nom}</a></li>`)}</ul>
  </div>
</section>

${appelFinal(c)}
`;
