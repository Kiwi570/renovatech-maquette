# Rapport d’audit

Projet : `renovatech-maquette` · 26/11/2026 15:36:33 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261126-143049-complet-partiel` · version ?v=1
- Échecs : **6**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-133958-rapide-cible | rapide | / | toutes | 11 | 13 | 1 | échecs |
| 20261126-134517-rapide-cible | rapide | /realisations,/savoir-faire,/entreprise,/contact,/ | toutes | 22 | 8 | 1 | échecs |
| 20261126-141217-standard | standard | toutes | toutes | 10 | 7 | 1 | échecs |
| 20261126-142958-standard-cible-partiel | standard | /realisations,/savoir-faire | fichiers, mesures | 0 | 2 | 0 | complet |
| **20261126-143049-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 6 | 4 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.conteneur.ouv-grille > div.ouv-texte:nth-of-type(1) > p.ouv-info.ouv-entree:nth-of-type(4) « Téléphone et WhatsApp +32 476 24 71 58 » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — div.conteneur.introuvable-grille > div > p.ouv-page-actions:nth-of-type(3) > span.info-cle « +32 476 24 71 58 » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/entreprise` — section#debut > div.ouv-scindee-texte:nth-of-type(1) > p.ouv-page-actions:nth-of-type(3) > span.info-cle « Quentin Royen, gérant et fondateur » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/savoir-faire` — section#debut > div.conteneur > p.ouv-page-actions:nth-of-type(3) > span.info-cle « Mission complète ou partielle » _(2560×1440 normal, 1000×560 sansJs, 2560×1440 sansWebgl)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — div.conteneur.introuvable-grille > div > p.ouv-page-actions:nth-of-type(3) > a.bouton « Revenir à l'accueil » _(1000×560 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/savoir-faire` — section#debut > div.conteneur > p.ouv-page-actions:nth-of-type(3) > a.bouton.bouton--pousse « Demander un devis » _(2560×1440 normal, 1000×560 sansJs, 2560×1440 sansWebgl)_

## À regarder

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#coordonnees « Coordonnées Renovatech SPRL 1200 Bruxelles Quentin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/entreprise` — section#architecte « Travailler avec votre architecte Votre architecte  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/entreprise` — section#reseaux « Suivez nos chantiers Photos et nouvelles des chant » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/savoir-faire` — section#environnement « Le souci de l'environnement Isolation, chauffage,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 320×568 sansWebgl, 375×667 sansWebgl, 390×844 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprise : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/entreprise,/savoir-faire --seulement=fichiers,mesures
```
