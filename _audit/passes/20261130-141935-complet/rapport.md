# Rapport d’audit

Projet : `renovatech-maquette` · 30/11/2026 15:40:22 · 21 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261130-141935-complet` · version ?v=1
- Échecs : **0**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (6), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (4), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | — dispensé | glisse : le voile monte comme une couche qu'on pose, geste du métier (les couches du chantier) |
| 4. Quelque chose relie les sections et les pages | ✓ présent | sur les 5 page(s) |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur / |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-133958-rapide-cible | rapide | / | toutes | 11 | 13 | 1 | échecs |
| 20261126-134517-rapide-cible | rapide | /realisations,/savoir-faire,/entreprise,/contact,/ | toutes | 22 | 8 | 1 | échecs |
| 20261126-141217-standard | standard | toutes | toutes | 10 | 7 | 1 | échecs |
| 20261126-142958-standard-cible-partiel | standard | /realisations,/savoir-faire | fichiers, mesures | 0 | 2 | 0 | complet |
| 20261126-143049-complet-partiel | complet | toutes | mesures, ecran | 6 | 4 | 0 | échecs |
| 20261126-143732-complet-cible-partiel | complet | /,/404,/entreprise,/savoir-faire | fichiers, mesures | 1 | 4 | 0 | échecs |
| 20261126-144120-complet-cible-partiel | complet | /entreprise | fichiers, mesures | 0 | 3 | 0 | complet |
| 20261130-135625-standard | standard | toutes | toutes | 1 | 7 | 1 | échecs |
| 20261130-141406-standard-cible-partiel | standard | / | fichiers, mesures, ecran, mouvement | 0 | 1 | 0 | complet |
| **20261130-141935-complet** (celle-ci) | complet | toutes | toutes | 0 | 10 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées Renovatech SPRL 1200 Bruxelles Quentin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/entreprise` — section#architecte « Travailler avec votre architecte Votre architecte  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/entreprise` — section#reseaux « Suivez nos chantiers Photos et nouvelles des chant » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/savoir-faire` — section#environnement « Le souci de l'environnement Isolation, chauffage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 320×568 sansWebgl, 375×667 sansWebgl, 390×844 sansWebgl)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/savoir-faire` — à 2317 ms (différence 26 %) (films/ouverture-savoir-faire-1366.png) _(1366×768 film)_

### transition : changement brusque (1)

- **transition : changement brusque** — `/ → /realisations` — à 950 ms (différence 21 %) (films/transition-vers-realisations-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/realisations` — écran différent à la même position après rechargement (4.0 %), voir comparaisons/rechargement-realisations-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/savoir-faire` — 4 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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
- Journal v1 : 9 étape(s) notée(s), 115 min de travail pour 170 min de budget, 5791 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 8 min pour 5 prévues.
- Journal : « audit standard, regard neuf et corrections (avec les images Grok) » 25 min pour 15 prévues.
- Journal : « livraison » 7 min pour 5 prévues.
- Grille wouahou : point « 3. La transition reprend le motif » dispensé (config.json) : glisse : le voile monte comme une couche qu'on pose, geste du métier (les couches du chantier).
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2844 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2539 ms depuis le premier octet
- Ouverture /entreprise (1366×768) : 2387 ms depuis le premier octet
- film de l'ouverture /entreprise 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisations (1366×768) : 2872 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2728 ms depuis le premier octet
- Ouverture / (390×844) : 2808 ms depuis le premier octet
- Ouverture /contact (390×844) : 2547 ms depuis le premier octet
- Ouverture /entreprise (390×844) : 2363 ms depuis le premier octet
- film de l'ouverture /entreprise 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisations (390×844) : 2875 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2702 ms depuis le premier octet
- film de l'ouverture /savoir-faire 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 400 images d’intro, 7 de voile et 132 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprise : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 397, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 133, tâche la plus longue 0 ms
- Fluidité /entreprise 1366×768 (molette) : 0 % d'images lentes sur 249, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /entreprise 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Vitesse / : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprise : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.46 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
