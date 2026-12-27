# Plan de réalisation : ParcAuto

Priorité en cas de conflit : cahier des charges, puis REFERENCE_BIBLE.md, puis ce plan.

## Règles de code

- HTML, CSS, JS vanilla. CDN : SweetAlert2, Chart.js, jsPDF.
- const par défaut, jamais var. Pas d'import, de chaînage optionnel, de destructuring ni de DOMContentLoaded.
- Identifiants, commentaires et traces console en français.
- DOM construit avec createElement, textContent et appendChild.

## Fichiers

index.html, app.html, style.css, et dans js/ : donnees, i18n, utils, auth, crud, dashboard, app.

Ordre de chargement sur app.html : CDN, donnees, i18n, utils, auth, crud, dashboard, app.

## Décisions

| Sujet | Règle |
|---|---|
| CRUD | Un seul moteur (liste, formulaire, détails, suppression) et 5 configurations |
| Rôles | admin ou user, vérifiés à la création de chaque bouton |
| Identifiants | Nombres ; nouvel identifiant = maximum + 1 |
| Langue | Valeurs stockées en français, affichage traduit sur place |
| Données initiales | Copiées, 12 à 15 par entité, avec un véhicule, un client et une marque sans référence, et une réservation du jour |
| Jours de location | Différence entre les dates, au minimum 1 |
| Plaque | Format 123-A-45 |
| Téléphone | 10 chiffres commençant par 05, 06 ou 07 |
| Suppression | Bloquée pour une marque avec véhicules, un véhicule avec réservations ou maintenances, un client avec réservations |

## Tâches

Une tâche n'est finie que quand son test passe.

| # | Tâche | Contenu | Test de sortie |
|---|---|---|---|
| 1 | HTML et CSS | Login, navbar, sidebar, palette, mode sombre, RTL, mobile | W3C sans erreur, sidebar à droite en RTL |
| 2 | Données | Classes Vehicule et GestionnaireParc, données initiales, localStorage | Données conservées après rechargement |
| 3 | Internationalisation | Dictionnaires FR, AR, EN, direction, langue sauvegardée | Langue conservée entre login et application |
| 4 | Utilitaires | Debounce, CSV, PDF, noms liés, intégrité référentielle | Nouvel identifiant correct, CSV d'une liste vide sans erreur |
| 5 | Authentification | Login, session, rôles, déconnexion | Sans session, retour au login sans boucle |
| 6 | CRUD Marques | Liste avec recherche, 2 filtres, tri, pagination ; formulaire ; détails ; suppression | Saisie invalide refusée |
| 7 | Véhicules et Clients | Deux configurations de plus, validation des formats | Marque affichée par son nom, blocages actifs |
| 8 | Réservations et Maintenances | Listes liées, jours et montant calculés | Montant correct pour 1 et 7 jours |
| 9 | Exports | PDF par fiche (français), CSV de la liste filtrée | Fichiers lisibles pour les 5 entités |
| 10 | Dashboard | 6 KPI, 5 graphiques, filtres Période et Catégorie, mise à jour des graphiques | Chaque filtre modifie les chiffres concernés |
| 11 | Finitions | Mode sombre, réinitialisation, mobile | Données d'origine restaurées après un ajout |
| 12 | Recette | FR, AR, EN ; admin et user | Aucun texte non traduit |

## Rapport (4 points)

12 à 20 pages, commencé dès la tâche 5 : page de garde, table des matières, introduction, analyse, architecture, réalisation, tests, limites, conclusion, annexes.

## Démo de 10 minutes

1. Login admin, dashboard et filtres.
2. Cycle CRUD complet, un blocage de suppression puis une suppression libre.
3. Réservation avec montant calculé.
4. Arabe, mode sombre, rôle user.
5. Explication de 2 ou 3 fonctions, sans notes.