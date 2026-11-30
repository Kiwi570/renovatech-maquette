/* Contact : le numéro en très grand (effet « numero »), demande de devis en quatre étapes préremplie
   depuis l'outil de l'accueil (?type=…&postes=…), récapitulatif en direct, coordonnées. */
import { html } from '../../outils/gabarit.mjs';
import { titre, schemaMaison } from '../gabarits/composants.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1280.webp' };

const projets = ['renovation', 'extension', 'construction'];

export default (c) => {
  const t = c.site.contact;
  const groupes = t.telephone.split(' ');
  return html`
<section class="ouv-page ouv-contact" id="debut">
  <div class="conteneur ouv-contact-grille">
    <div>
      <p class="surtitre ouv-entree">${c.t('contact.surtitre')}</p>
      ${titre(c, 1, 'contact.titreFin', 'contact.titreGras')}
      <p class="ouv-page-texte masque-ecran-bas" data-anime>${c.t('contact.texte')}</p>
      <a class="numero" href="tel:${t.telephoneLien}" data-effet="numero" data-info-cle aria-label="${c.s('commun.appeler')} ${t.telephone}">${groupes.map((g) => html`<span>${g}</span>`)}</a>
      <p class="contact-liens ouv-entree">
        <a class="bouton" href="#devis" data-action-principale>${c.t('contact.action')}</a>
        <a class="bouton bouton--contour" href="${t.whatsapp}" target="_blank" rel="noopener" aria-label="${c.s('commun.whatsapp')}, ${c.s('commun.nouvelOnglet')}">${c.t('commun.whatsapp')}</a>
      </p>
    </div>
    ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.alt'), priorite: true, classe: 'contact-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
  </div>
</section>

<section class="section fond-blanc devis-section" id="devis">
  <div class="conteneur">
    <div class="section-tete">
      ${titre(c, 2, 'contact.devisTitreFin', 'contact.devisTitreGras')}
      <p data-anime>${c.t('contact.devisTexte')}</p>
    </div>
    <div class="devis-grille">
      <form class="devis" data-formulaire data-devis action="#" novalidate data-anime>
        <ol class="devis-progres" aria-label="${c.s('contact.devisTitreFin')} ${c.s('contact.devisTitreGras')}">
          ${[1, 2, 3, 4].map((k) => html`<li><span>${c.t('contact.etape' + k)}</span></li>`)}
        </ol>
        <div class="devis-etapes">
          <fieldset class="devis-etape actif">
            <legend>${c.t('contact.etape')} 1 ${c.t('contact.sur')} 4 · ${c.t('contact.etape1')}</legend>
            <div class="champ" role="radiogroup" aria-label="${c.s('contact.profil')}">
              <span class="champ-titre">${c.t('contact.profil')}</span>
              <div class="choix-rangee">
                <label class="pastille"><input type="radio" name="profil" value="particulier" checked><span>${c.t('contact.profilParticulier')}</span></label>
                <label class="pastille"><input type="radio" name="profil" value="architecte"><span>${c.t('contact.profilArchitecte')}</span></label>
              </div>
            </div>
            <div class="champ" role="radiogroup" aria-label="${c.s('contact.type')}">
              <span class="champ-titre">${c.t('contact.type')}</span>
              <div class="choix-rangee">
                ${projets.map((p, i) => html`<label class="pastille"><input type="radio" name="type" value="${p}" required${i === 0 ? ' checked' : ''}><span>${c.t('projets.' + p)}</span></label>`)}
                <label class="pastille"><input type="radio" name="type" value="autre" required><span>${c.t('contact.autre')}</span></label>
              </div>
            </div>
          </fieldset>
          <fieldset class="devis-etape">
            <legend>${c.t('contact.etape')} 2 ${c.t('contact.sur')} 4 · ${c.t('contact.etape2')}</legend>
            <div class="champ">
              <span class="champ-titre">${c.t('contact.postes')}</span>
              <div class="choix-rangee">
                <label class="pastille pastille--case"><input type="checkbox" name="complete" value="oui" checked><span>${c.t('contact.missionComplete')}</span></label>
                ${c.donnees.couches.map((x) => html`<label class="pastille pastille--case"><input type="checkbox" name="poste" value="${x.id}" checked><span>${x.nom}</span></label>`)}
              </div>
            </div>
          </fieldset>
          <fieldset class="devis-etape">
            <legend>${c.t('contact.etape')} 3 ${c.t('contact.sur')} 4 · ${c.t('contact.etape3')}</legend>
            <div class="champs-duo">
              <div class="champ"><label for="d-commune">${c.t('contact.commune')}</label><input id="d-commune" name="commune" autocomplete="address-level2" required></div>
              <div class="champ"><label for="d-cp">${c.t('contact.codePostal')} <span class="facultatif">(${c.t('contact.facultatif')})</span></label><input id="d-cp" name="cp" inputmode="numeric" autocomplete="postal-code"></div>
            </div>
            <div class="champ" role="radiogroup" aria-label="${c.s('contact.architecteQ')}">
              <span class="champ-titre">${c.t('contact.architecteQ')}</span>
              <div class="choix-rangee">
                <label class="pastille"><input type="radio" name="architecte" value="oui" required><span>${c.t('contact.architecteOui')}</span></label>
                <label class="pastille"><input type="radio" name="architecte" value="non" required><span>${c.t('contact.architecteNon')}</span></label>
                <label class="pastille"><input type="radio" name="architecte" value="recherche" required><span>${c.t('contact.architecteEnCours')}</span></label>
              </div>
            </div>
            <div class="champ"><label for="d-delai">${c.t('contact.delai')} <span class="facultatif">(${c.t('contact.facultatif')})</span></label>
              <select id="d-delai" name="delai"><option value="">${c.t('contact.delaiChoix')}</option>${[1, 2, 3, 4].map((k) => html`<option value="d${k}">${c.t('contact.delai' + k)}</option>`)}</select></div>
          </fieldset>
          <fieldset class="devis-etape">
            <legend>${c.t('contact.etape')} 4 ${c.t('contact.sur')} 4 · ${c.t('contact.etape4')}</legend>
            <div class="champ"><label for="d-nom">${c.t('contact.nom')}</label><input id="d-nom" name="nom" autocomplete="name" required></div>
            <div class="champs-duo">
              <div class="champ"><label for="d-tel">${c.t('contact.tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel" required></div>
              <div class="champ"><label for="d-email">${c.t('contact.email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
            </div>
            <div class="champ"><label for="d-message">${c.t('contact.message')} <span class="facultatif">(${c.t('contact.facultatif')})</span></label><textarea id="d-message" name="message" rows="4"></textarea></div>
            <p class="mention-donnees">${c.tb('contact.donnees')}</p>
            <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
            <p data-message-envoi role="status" tabindex="-1" hidden></p>
          </fieldset>
        </div>
        <div class="devis-nav">
          <button type="button" class="bouton bouton--contour" data-devis-precedent>${c.t('contact.precedent')}</button>
          <button type="button" class="bouton" data-devis-suivant>${c.t('contact.suivant')}</button>
        </div>
      </form>
      <aside class="recap" data-grille="fil" data-recap data-vide="${c.s('contact.recapVide')}" aria-live="polite" data-fx="vitesse" data-fx-force="1">
        ${schemaMaison({ label: c.s('contact.recap') })}
        <h3>${c.t('contact.recap')}</h3>
        <dl>
          <div><dt>${c.t('contact.profil')}</dt><dd data-recap-profil>${c.t('contact.profilParticulier')}</dd></div>
          <div><dt>${c.t('contact.type')}</dt><dd data-recap-type>${c.t('projets.renovation')}</dd></div>
          <div><dt>${c.t('contact.postes')}</dt><dd data-recap-postes>${c.t('accueil.mission.complete')}</dd></div>
          <div><dt>${c.t('contact.commune')}</dt><dd data-recap-lieu>${c.t('contact.recapVide')}</dd></div>
          <div><dt>${c.t('contact.architecteQ')}</dt><dd data-recap-architecte>${c.t('contact.recapVide')}</dd></div>
          <div><dt>${c.t('contact.delai')}</dt><dd data-recap-delai>${c.t('contact.recapVide')}</dd></div>
        </dl>
      </aside>
    </div>
  </div>
</section>

<section class="section coordonnees" id="coordonnees">
  <div class="conteneur">
    <h2 class="titre titre--moyen" data-anime="lignes"><span class="t-fin">${c.t('contact.coordonneesTitre')}</span></h2>
    <div class="coordonnees-grille" data-anime="cascade">
      <div><h3>${c.t('contact.societe')}</h3><p>${t.adresse}<br>${c.t('contact.gerant')}</p></div>
      <div><h3>${c.t('commun.telephone')}</h3><p><a href="tel:${t.telephoneLien}">${t.telephone}</a><br><a href="${t.whatsapp}" target="_blank" rel="noopener" aria-label="${c.s('commun.whatsapp')}, ${c.s('commun.nouvelOnglet')}">${c.t('commun.whatsapp')}</a></p></div>
      <div><h3>${c.t('commun.email')}</h3><p><span class="selectionnable">${t.email}</span></p></div>
      <div><h3>${c.t('commun.suivre')}</h3><p>${c.site.reseaux.map((r, i) => html`${i ? ' · ' : ''}<a href="${r.url}" target="_blank" rel="noopener" aria-label="${r.nom}, ${c.s('commun.nouvelOnglet')}">${r.nom}</a>`)}</p></div>
    </div>
  </div>
</section>
`;
};
