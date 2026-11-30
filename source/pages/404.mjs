/* Page 404 aux couleurs de Renovatech : une porte neuve qui donne sur un mur. */
import { html } from '../../outils/gabarit.mjs';
import { titre } from '../gabarits/composants.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv-page introuvable" id="debut">
  <div class="conteneur introuvable-grille">
    <div>
      <p class="surtitre ouv-entree">404</p>
      ${titre(c, 1, 'introuvable.titreFin', 'introuvable.titreGras')}
      <p class="ouv-page-texte" data-anime>${c.t('introuvable.texte')}</p>
      <p class="ouv-page-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}
        <span class="info-cle" data-info-cle>${c.site.contact.telephone}</span></p>
    </div>
    ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="zoom" data-iris-centre' })}
  </div>
</section>
`;
