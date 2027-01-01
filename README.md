# ParcAuto — Gestion de parc automobile

Application web en HTML, CSS et JavaScript (sans framework) pour gérer un parc de véhicules : connexion, tableau de bord, gestion des véhicules, marques, clients, réservations et maintenances.

## Auteurs

- **Taha El Adlaoui** : `js/donnees.js`, `js/i18n.js`, `js/auth.js`
- **Aymane Massouss** : `js/utils.js`, `js/crud.js`, `js/dashboard.js`, `js/app.js`

## Lancer le projet

Le projet est entièrement statique (pas de build, pas d'installation).

### Avec Python

```bash
python3 -m http.server 8000
```

Puis ouvrir : http://127.0.0.1:8000/index.html

### Avec VS Code

Installer l'extension **Live Server**, puis cliquer sur **Go Live** sur `index.html`.

> Il est conseillé de passer par un petit serveur local (et pas `file://`) pour que `localStorage` et les bibliothèques CDN fonctionnent normalement.

## Compte de démonstration

| E-mail | Mot de passe |
|---|---|
| `admin@app.com` | `admin123` |

Le bouton « Remplir » dans la section « Compte de démonstration » sur la page de connexion remplit les champs automatiquement.
<img width="1866" height="986" alt="image" src="https://github.com/user-attachments/assets/35928a45-e640-44e5-9a91-1f267901103c" />


## Fonctionnalités

- **Connexion / déconnexion** : session enregistrée dans `localStorage`, page `app.html` protégée.
- **Tableau de bord** :
  - 6 cartes KPI (total véhicules, disponibles, en maintenance, clients, réservations actives, chiffre d'affaires estimé).
  - 5 graphiques avec Chart.js (2 donuts, barres, ligne, radar).
  - Filtres globaux par période et par catégorie.
- **CRUD complet pour 5 entités** : véhicules, marques, clients, réservations, maintenances.
  - Recherche instantanée (debounce), filtres, tri par colonne, pagination.
  - Formulaire d'ajout / modification avec validation des champs.
  - Page de détails et export PDF de la fiche (jsPDF).
  - Export CSV de la liste filtrée.
  - Suppression avec confirmation (SweetAlert2) et vérification des références.
- **Réservations** : calcul automatique du nombre de jours, du montant total et de la catégorie.
- **Multilingue** : français, arabe (RTL) et anglais, choix sauvegardé dans `localStorage`.
- **Mode sombre** : bascule clair / sombre mémorisée dans `localStorage`.
- **Réinitialisation** : le bouton « Réinitialiser les données » restaure les données d'origine.
- **Responsive** : menu latéral transformé en menu mobile avec bouton burger.

## Structure du projet

```
.
├── .gitignore
├── index.html        page de connexion
├── app.html          application (dashboard + CRUD)
├── style.css         feuille de style unique
├── README.md
├── ASSETS/
│   ├── AT_logo.jpeg      logo de l'application
│   └── landing_pic.jpeg  image de la page de connexion
└── js/
    ├── donnees.js    classes ES6, compte utilisateur, données initiales, localStorage
    ├── i18n.js       traductions FR / AR / EN, RTL, application de la langue
    ├── utils.js      debounce, trouverNomLie, références, CSV, PDF
    ├── auth.js       connexion, session, thème sombre, déconnexion
    ├── crud.js       moteur CRUD générique pour les 5 entités
    ├── dashboard.js  KPI, graphiques et filtres du tableau de bord
    └── app.js        navigation entre les vues, menu mobile, réinitialisation
```


## Données

Les données initiales sont définies dans `js/donnees.js` puis copiées dans `localStorage` au premier lancement. Toute modification (ajout, edition, suppression) est enregistrée dans `localStorage`, donc conservée après rechargement de la page.
<img width="1866" height="986" alt="image" src="https://github.com/user-attachments/assets/3706b7fc-a1c0-4f47-aa8e-66466cfcf9d9" />


## Bibliothèques externes (CDN)

- [Chart.js](https://www.chartjs.org/) — graphiques du tableau de bord
- [SweetAlert2](https://sweetalert2.github.io/) — messages et confirmations
- [jsPDF](https://github.com/parallax/jsPDF) — export des fiches en PDF
