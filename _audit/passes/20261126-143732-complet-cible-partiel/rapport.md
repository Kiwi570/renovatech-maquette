# Rapport d’audit

Projet : `renovatech-maquette` · 26/11/2026 15:41:12 · 4 min · 4 page(s) · audit complet ciblé sur /,/404,/entreprise,/savoir-faire (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-143732-complet-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (156), balayage (3)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-133958-rapide-cible | rapide | / | toutes | 11 | 13 | 1 | échecs |
| 20261126-134517-rapide-cible | rapide | /realisations,/savoir-faire,/entreprise,/contact,/ | toutes | 22 | 8 | 1 | échecs |
| 20261126-141217-standard | standard | toutes | toutes | 10 | 7 | 1 | échecs |
| 20261126-142958-standard-cible-partiel | standard | /realisations,/savoir-faire | fichiers, mesures | 0 | 2 | 0 | complet |
| 20261126-143049-complet-partiel | complet | toutes | mesures, ecran | 6 | 4 | 0 | échecs |
| **20261126-143732-complet-cible-partiel** (celle-ci) | complet | /,/404,/entreprise,/savoir-faire | fichiers, mesures | 1 | 4 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/entreprise` — section#debut > div.ouv-scindee-texte:nth-of-type(1) > p.ouv-page-actions:nth-of-type(3) > span.info-cle « Quentin Royen, gérant et fondateur » _(844×390 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (3)

- **section sans visuel** — `/entreprise` — section#architecte « Travailler avec votre architecte Votre architecte  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/entreprise` — section#reseaux « Suivez nos chantiers Photos et nouvelles des chant » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/savoir-faire` — section#environnement « Le souci de l'environnement Isolation, chauffage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 320×568 sansWebgl, 375×667 sansWebgl, 390×844 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 46 min de travail pour 115 min de budget, 3 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 8 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/entreprise --seulement=fichiers,mesures
```
