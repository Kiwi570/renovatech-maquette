# Rapport d’audit

Projet : `renovatech-maquette` · 26/11/2026 15:29:13 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **10 échec(s)**
- Passe : `20261126-141217-standard` · version ?v=1
- Échecs : **10**
- À regarder : **7**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (6), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (4), vitesse (5), captures (1)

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
| **20261126-141217-standard** (celle-ci) | standard | toutes | toutes | 10 | 7 | 1 | échecs |

## Échecs

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(3) > strong « Villers » — avec figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(4) > span « Chauffage et sanitaires » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(3) > span « Nouvelle construction » — avec figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(5) > strong « Gembloux » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +4)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(5) > span « Isolation et toiture » — avec div.conteneur.ouv-carte-grille > figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-echelle-texte:nth-of-type(6) « 10 km » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(3) > span « Nouvelle construction » — avec div.conteneur.ouv-carte-grille > figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-echelle-texte:nth-of-type(6) « 10 km » _(844×390 normal)_
- **textes qui se chevauchent** — `/realisations` — figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(5) > strong « Gembloux » — avec div.conteneur.ouv-carte-grille > figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-echelle-texte:nth-of-type(6) « 10 km » _(844×390 normal)_

### élément recouvert (2)

- **élément recouvert** — `/realisations` — figure.carte-chantiers > div.carte-boite > svg > g.carte-lieu:nth-of-type(4) — par div.conteneur.ouv-carte-grille > figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(4) « Thorembais Chauffage et sanitaires » _(768×1024 normal)_
- **élément recouvert** — `/realisations` — figure.carte-chantiers > div.carte-boite > svg > g.carte-lieu:nth-of-type(6) — par figure.carte-chantiers > div.carte-boite > p.carte-etiquette.carte-lieu:nth-of-type(3) > span « Nouvelle construction » _(768×1024 normal, 390×844 normal)_

### contraste sur image (1)

- **contraste sur image** — `/savoir-faire` — section#debut > div.conteneur > p.surtitre.ouv-entree:nth-of-type(1) « Savoir-faire » — 3.39:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/savoir-faire` — section#debut > div.conteneur > p.ouv-page-actions:nth-of-type(3) > a.bouton.bouton--pousse « Demander un devis » _(1366×768 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/savoir-faire` — section#debut > div.conteneur > p.ouv-page-actions:nth-of-type(3) > span.info-cle « Mission complète ou partielle » _(1366×768 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées Renovatech SPRL 1200 Bruxelles Quentin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprise` — section#architecte « Travailler avec votre architecte Votre architecte  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprise` — section#reseaux « Suivez nos chantiers Photos et nouvelles des chant » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/savoir-faire` — section#environnement « Le souci de l'environnement Isolation, chauffage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/realisations` — écran différent à la même position après rechargement (4.1 %), voir comparaisons/rechargement-realisations-*.png _(1366×768)_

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
- Journal v1 : 5 étape(s) notée(s), 46 min de travail pour 115 min de budget, 3 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 8 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /contact, /entreprise, /realisations, /savoir-faire.
- Grille wouahou : point « 3. La transition reprend le motif » dispensé (config.json) : glisse : le voile monte comme une couche qu'on pose, geste du métier (les couches du chantier).
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2831 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2548 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /entreprise (1366×768) : 2370 ms depuis le premier octet
- film de l'ouverture /entreprise 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisations (1366×768) : 2880 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2660 ms depuis le premier octet
- film de l'ouverture /savoir-faire 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2755 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2528 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /entreprise (390×844) : 2349 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2874 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2685 ms depuis le premier octet
- bords de l’écran /entreprise 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 485 images d’intro, 10 de voile et 133 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprise : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 404, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 113, tâche la plus longue 0 ms
- Fluidité /entreprise 1366×768 (molette) : 0 % d'images lentes sur 240, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 273, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 1 % d'images lentes sur 277, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /entreprise 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprise : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.44 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/realisations,/savoir-faire --seulement=fichiers,mesures
```
