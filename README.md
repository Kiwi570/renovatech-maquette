# Renovatech · maquette v1

Maquette du futur site de Renovatech (entreprise générale en bâtiment, Bruxelles), d'après le site actuel www.renovatech.be.
Adresse de la maquette : https://renovatech-maquette.vercel.app

## Ce que contient la v1

- **Accueil** : la photo de l'extension en bois s'ouvre dans la maison du logo ; quatre chantiers ; le chantier couche par couche ; avec votre architecte ; « Une Brique dans le Ventre » ; votre mission, complète ou partielle (préremplit le devis) ; appel final.
- **Réalisations** : carte des quatre chantiers ; un chapitre par chantier ; photos des chantiers dans une visionneuse.
- **Savoir-faire** : rénovation, extension, nouvelle construction ; les cinq couches du métier ; mission complète ou partielle ; techniques traditionnelles et méthodes nouvelles ; environnement.
- **L'entreprise** : Quentin Royen ; engagements ; travailler avec votre architecte ; RTBF ; réseaux.
- **Contact** : téléphone et WhatsApp ; demande de devis en quatre étapes (simulée) ; coordonnées.
- **404** aux couleurs du client.

Direction « Les couches » : chaux, blanc et forêt, vert chantier ; Archivo fin et gras (comme RENOVA·TECH), Instrument Sans.

## Fiche : ce que le client doit fournir (à compléter)

- Mentions légales : à compléter (éditeur, forme et siège de la société, numéro d'entreprise BCE, TVA).
- Numéro d'entreprise BCE : à compléter (absent du site actuel ; il doit figurer sur le site d'une entreprise belge).
- Forme de la société : le site indique « SPRL », forme remplacée par « SRL » depuis le Code des sociétés et des associations de 2019 : à confirmer.
- Adresse complète du siège : à compléter (le site ne donne que « 1200 Bruxelles »).
- Politique de confidentialité : à compléter (formulaire de devis).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse relevée sur vercel.com le 26 novembre 2026, à revérifier à la mise en ligne).
- Assurances et agréations (responsabilité civile, décennale, accès à la profession) : à compléter si le client veut les afficher.
- Crédits des illustrations générées : à reporter dans les mentions légales (images marquées « Illustration générée »).

## Retiré ou remplacé faute d'information

- Détails de chaque chantier (année, surface, durée, architecte) : absents du site, non affichés. Chaque chantier montre son lieu, son type de travaux et les couches concernées.
- Rattachement des photos aux chantiers : le site Wix ne le précise pas. Il a été fait d'après le sujet des photos (villa à colombages = Kortenberg, bardage rouge = Villers, chauffage par le sol = Thorembais, charpente = Gembloux) : **à confirmer par le client**.
- Couches indiquées pour chaque chantier : déduites du type de travaux du site (rénovation complète = toutes les couches, nouvelle construction = gros œuvre et toiture, etc.) : à confirmer.
- Carte des réalisations : « Villers » placé à Villers-la-Ville (le plus proche de Thorembais et de Gembloux) : à confirmer. Carte schématique, échelle approximative.
- Portrait de Quentin Royen : absent, remplacé par la marque du logo. Une photo réelle est à fournir.
- Avis clients, chiffres, certifications : absents du site, non affichés.
- E-mail : le site affiche info@renovatech.be, mais son lien e-mail ouvre renovatech.mail@gmail.com. La maquette affiche info@renovatech.be : à confirmer.
- « Une Brique dans le Ventre » : la phrase du site (« deux projets sélectionnés ») est reprise telle quelle. L'article RTBF lié ne cite pas Renovatech : à vérifier avant la mise en ligne.

## À la mise en ligne définitive

À retirer : la consigne noindex (dans chaque page et dans `vercel.json`) ; la mention « Maquette de présentation » du pied de page ; les formulaires simulés (à brancher sur un vrai envoi) ; les mentions « à compléter » du pied de page, à remplacer par les vraies pages.
À garder : la mention « Illustration générée » sur chaque image générée.

## Technique

Site statique (HTML, CSS, JavaScript), pages générées par `node outils/generer.mjs` depuis `donnees/` et `source/`. Images : `plan-images.json` et le pipeline de la bibliothèque. Audit : `node _audit/audit.mjs`.
