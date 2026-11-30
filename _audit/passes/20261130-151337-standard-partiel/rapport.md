# Rapport d’audit

Projet : `renovatech-maquette` · 30/11/2026 16:24:37 · 11 min · 6 page(s) · audit standard (étapes : fichiers, mesures, mouvement, parcours, ecran, fluidite)

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261130-151337-standard-partiel` · version ?v=2
- Échecs : **7**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (66), balayage (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (9), souris immobile (5)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-145450-standard | standard | toutes | toutes | 23 | 7 | 2 | échecs |
| **20261130-151337-standard-partiel** (celle-ci) | standard | toutes | fichiers, mesures, mouvement, parcours, ecran, fluidite | 7 | 6 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.conteneur.ouv-grille > div.ouv-texte:nth-of-type(1) > p.ouv-info.ouv-entree:nth-of-type(4) « Téléphone et WhatsApp +32 476 24 71 58 » _(320×568 normal, 320×568 sansJs)_

### texte coupé (6)

- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(5) > figure.media.plaque « Illustration générée » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(1) > figure.media.plaque « Illustration générée » _(320×568 normal)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(2) > figure.media.plaque « Illustration générée » _(320×568 normal)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(3) > figure.media.plaque « Illustration générée » _(320×568 normal)_
- **texte coupé** — `/` — ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque > figcaption.mention-ia « Illustration générée » — coupé par div.conteneur.couches-grille > ol.couches-liste > li.couche:nth-of-type(4) > figure.media.plaque « Illustration générée » _(320×568 normal)_
- **texte coupé** — `/` — div.trio:nth-of-type(2) > div.trio-maisons > button.trio-maison.trio-maison--nous:nth-of-type(3) > span « Renovatech » — coupé par section#architecte « Notre façon de travailler Avec votre architecte Vo » _(320×568 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées Renovatech SPRL 1200 Bruxelles Quentin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprise` — section#architectes « Travailler avec votre architecte Vous êtes archite » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprise` — section#reseaux « Suivez nos chantiers Photos et nouvelles des chant » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/savoir-faire` — section#environnement « Le souci de l'environnement Isolation, chauffage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /contact, /entreprise, /realisations, /savoir-faire.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprise : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 334, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 135, tâche la plus longue 0 ms
- Fluidité /entreprise 1366×768 (molette) : 0 % d'images lentes sur 242, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 284, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 0 % d'images lentes sur 276, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1358, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /entreprise 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
