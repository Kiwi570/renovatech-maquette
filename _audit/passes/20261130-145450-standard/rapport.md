# Rapport d’audit

Projet : `renovatech-maquette` · 30/11/2026 16:12:43 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **23 échec(s)**
- Passe : `20261130-145450-standard` · version ?v=2
- Échecs : **23**
- À regarder : **7**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (6), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (6), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | — dispensé | glisse : le voile monte comme une couche qu'on pose, geste du métier (les couches du chantier) |
| 4. Quelque chose relie les sections et les pages | ✓ présent | sur les 5 page(s) |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | ✓ présent | geste du métier sur / |
| 7. L’action principale a un retour physique | ✓ présent | sur / |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### texte coupé (6)

- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque « Illustration générée » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque « Illustration générée » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque « Illustration générée » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque « Illustration générée » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque « Illustration générée » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/` — div.conteneur.ouv-grille > div.ouv-maison:nth-of-type(2) > p.ouv-aide > span.aide-doigt:nth-of-type(2) « Faites glisser la maison du doigt » — coupé par section#debut « Rénover avec votre architecte Demander un devis Té » _(844×390 normal)_

### élément recouvert (2)

- **élément recouvert** — `/` — div.conteneur.architecte-grille > div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--vous:nth-of-type(1) « Vous » — par div.conteneur.architecte-grille > div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--archi:nth-of-type(2) « Votre architecte » _(768×1024 normal, 390×844 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/` — div.conteneur.architecte-grille > div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--archi:nth-of-type(2) « Votre architecte » — par div.conteneur.architecte-grille > div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--nous:nth-of-type(3) « Renovatech » _(768×1024 normal, 390×844 normal, 1366×768 normal, 1920×1080 normal)_

### débordement horizontal (2)

- **débordement horizontal** — `/` — div.conteneur.architecte-grille > div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--nous:nth-of-type(3) « Renovatech » — page large de 1368 px pour un écran de 1366 px _(1366×768 normal, 1366×768 sansWebgl)_
- **débordement horizontal** — `/` — page large de 373 px — largeurs : 320 à 1360 px (25 largeurs) _(balayage 320–1920 normal)_

### textes qui se chevauchent (11)

- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — avec ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque > figcaption.mention-ia « Illustration générée » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/` — div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--archi:nth-of-type(2) > span « Votre architecte » — avec div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--nous:nth-of-type(3) > span « Renovatech » _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.conteneur.ouv-grille > div.ouv-texte:nth-of-type(1) > p.ouv-info.ouv-entree:nth-of-type(4) « Téléphone et WhatsApp +32 476 24 71 58 » _(320×568 sansJs)_

### effet du plan absent (1)

- **effet du plan absent** — « chantier » : aucun élément data-effet="chantier"

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées Renovatech SPRL 1200 Bruxelles Quentin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprise` — section#architectes « Travailler avec votre architecte Vous êtes archite » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprise` — section#reseaux « Suivez nos chantiers Photos et nouvelles des chant » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/savoir-faire` — section#environnement « Le souci de l'environnement Isolation, chauffage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_

## Non lancé

- **parcours:menu** : locator.click: Timeout 30000ms exceeded.
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /contact, /entreprise, /realisations, /savoir-faire.
- Grille wouahou : point « 3. La transition reprend le motif » dispensé (config.json) : glisse : le voile monte comme une couche qu'on pose, geste du métier (les couches du chantier).
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2879 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2540 ms depuis le premier octet
- Ouverture /entreprise (1366×768) : 2390 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2880 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2670 ms depuis le premier octet
- Ouverture / (390×844) : 2894 ms depuis le premier octet
- Ouverture /contact (390×844) : 2525 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /entreprise (390×844) : 2348 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2888 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2708 ms depuis le premier octet
- bords de l’écran /savoir-faire 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 448 images d’intro, 14 de voile et 130 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprise : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 337, tâche la plus longue 67 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 136, tâche la plus longue 0 ms
- Fluidité /entreprise 1366×768 (molette) : 0 % d'images lentes sur 246, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 292, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 0 % d'images lentes sur 278, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /entreprise 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.94 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprise : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.52 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,mouvement,parcours
```
