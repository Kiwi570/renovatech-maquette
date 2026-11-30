# Rapport d’audit

Projet : `renovatech-maquette` · 26/11/2026 15:00:47 · 15 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /realisations,/savoir-faire,/entreprise,/contact,/

## Résumé

- Statut : **22 échec(s)**
- Passe : `20261126-134517-rapide-cible` · version ?v=1
- Échecs : **22**
- À regarder : **8**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (30), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (10), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (4), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | — dispensé | glisse : le voile monte comme une couche qu'on pose, geste du métier (les couches du chantier) |
| 4. Quelque chose relie les sections et les pages | ⚠ à regarder | présent sur /entreprise, /, /realisations, /savoir-faire ; absent sur /contact |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur / |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-133958-rapide-cible | rapide | / | toutes | 11 | 13 | 1 | échecs |
| **20261126-134517-rapide-cible** (celle-ci) | rapide | /realisations,/savoir-faire,/entreprise,/contact,/ | toutes | 22 | 8 | 1 | échecs |

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `entreprise.html` — fichier introuvable : /assets/partage/entreprise-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `realisations.html` — fichier introuvable : /assets/partage/realisations-fr.jpg
- **image de partage** — `savoir-faire.html` — fichier introuvable : /assets/partage/savoir-faire-fr.jpg

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > svg > g.carte-lieu:nth-of-type(6) > text.carte-nom:nth-of-type(1) — avec section#debut > div.conteneur.ouv-carte-grille > figure.carte-chantiers > figcaption.carte-note « Carte schématique : positions des communes, échell » _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > svg > g.carte-lieu:nth-of-type(6) > text.carte-type:nth-of-type(2) — avec section#debut > div.conteneur.ouv-carte-grille > figure.carte-chantiers > figcaption.carte-note « Carte schématique : positions des communes, échell » _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > svg > g.carte-lieu:nth-of-type(4) > text.carte-nom:nth-of-type(1) — avec section#debut > div.conteneur.ouv-carte-grille > figure.carte-chantiers > figcaption.carte-note « Carte schématique : positions des communes, échell » _(844×390 normal)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > svg > g.carte-lieu:nth-of-type(4) > text.carte-type:nth-of-type(2) — avec section#debut > div.conteneur.ouv-carte-grille > figure.carte-chantiers > figcaption.carte-note « Carte schématique : positions des communes, échell » _(844×390 normal)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > svg > g:nth-of-type(7) > text.carte-type — avec section#debut > div.conteneur.ouv-carte-grille > figure.carte-chantiers > figcaption.carte-note « Carte schématique : positions des communes, échell » _(320×568 sansJs)_

### photo faible affichée en grand (8)

- **photo faible affichée en grand** — `/realisations` — a > figure.media.fx-fini > picture > img — facade-blanche (2/5, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — a > figure.media.fx-fini > picture > img — coursive (2/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — a > figure.media > picture > img — villers (3/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — a > figure.media > picture > img — gembloux (3/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — a > figure.media > picture > img — thorembais (2/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/realisations` — div.chapitre-media-bloc:nth-of-type(1) > figure.media.chapitre-media > picture > img « Façade et toiture en bardage de bois rouge, fenêtr » — villers (3/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/realisations` — div.chapitre-media-bloc:nth-of-type(1) > figure.media.chapitre-media > picture > img « Charpente neuve en bois clair vue de dessous, pout » — gembloux (3/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/savoir-faire` — article.projet:nth-of-type(3) > figure.media.fx-fini > picture > img « Façade et toiture en bardage de bois rouge, fenêtr » — villers (3/5, faible, 49 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### élément recouvert (1)

- **élément recouvert** — `/realisations` — div.conteneur.ouv-carte-grille > figure.carte-chantiers > svg > g.carte-lieu:nth-of-type(6) — par section#debut > div.conteneur.ouv-carte-grille > figure.carte-chantiers > figcaption.carte-note « Carte schématique : positions des communes, échell » _(390×844 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/savoir-faire` — section#debut > div.conteneur > p.ouv-page-actions:nth-of-type(3) > span.info-cle « Mission complète ou partielle » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### texte coupé (1)

- **texte coupé** — `/savoir-faire` — section#debut > div.conteneur > h1.titre.titre--clair > span.t-gras:nth-of-type(2) « au parachèvement » — coupé par section#debut « Illustration générée Du gros œuvre au parachèvemen » _(320×568 sansJs)_

### contraste sur image (1)

- **contraste sur image** — `/savoir-faire` — section#debut > div.conteneur > h1.titre.titre--clair > span.t-gras:nth-of-type(2) « au parachèvement » — 1.90:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — `/contact` — absent de cette page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées Renovatech SPRL 1200 Bruxelles Quentin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprise` — section#architecte « Travailler avec votre architecte Votre architecte  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprise` — section#reseaux « Suivez nos chantiers Photos et nouvelles des chant » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/savoir-faire` — section#environnement « Le souci de l'environnement Isolation, chauffage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl)_

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — section#debut > div.conteneur.ouv-carte-grille > figure.carte-chantiers > figcaption.carte-note « Carte schématique : positions des communes, échell » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 1 étape(s) notée(s), 6 min de travail pour 20 min de budget, 1 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /entreprise, /realisations, /savoir-faire.
- Grille wouahou : point « 3. La transition reprend le motif » dispensé (config.json) : glisse : le voile monte comme une couche qu'on pose, geste du métier (les couches du chantier).
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2878 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2603 ms depuis le premier octet
- Ouverture /entreprise (1366×768) : 2497 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2883 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2792 ms depuis le premier octet
- Ouverture / (390×844) : 2877 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2600 ms depuis le premier octet
- Ouverture /entreprise (390×844) : 2494 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2875 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2790 ms depuis le premier octet
- film de l'ouverture /savoir-faire 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 419 images d’intro, 9 de voile et 111 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprise : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 447, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 129, tâche la plus longue 0 ms
- Fluidité /entreprise 1366×768 (molette) : 0 % d'images lentes sur 244, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 305, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 2 % d'images lentes sur 288, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /entreprise 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 56 ms
- Vitesse / : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprise : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.42 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
