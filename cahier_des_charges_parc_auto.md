# Cahier des Charges — Gestion d'un Parc Automobile (ParcAuto)

**Module :** Programmation Web — JavaScript (EMSI, 2026-2027)

**Enseignante :** Pr. Salma SAMMAH

**Format :** Application Web Frontend (100 % côté client, sans backend Node.js)

**Organisation :** Individuel ou binôme (max 2 personnes)

**Alignement technique :** Conforme à `steering.md` (*quoi faire*) et `REFERENCE_BIBLE.md` (*comment coder et styler*).

## 1. Objectif du Projet

Concevoir une application web **simple, claire et orientée interface utilisateur (UI)** permettant de gérer un parc automobile / agence de location de véhicules : suivre les véhicules, leurs marques/catégories, les clients, les réservations et les maintenances, avec un tableau de bord visuel, la gestion multilingue (**FR / AR RTL / EN**), et des exports **CSV / PDF**.

Chaque ligne de code doit rester **lisible et défendable en français** lors de la soutenance orale de 10 minutes (sans PPT, démo live directe).

## 2. Contraintes Techniques & Style de Code (Bible de la prof)

### Stack autorisée & architecture

* **Base :** HTML5 sémantique (valide W3C), CSS3 (Flexbox/Grid, responsive), JavaScript Vanilla ES6+.

* **Interdictions strictes :** Pas de Node.js backend, pas de template pré-fait complet, pas de bundler/npm/TypeScript, pas de jQuery, pas de framework (sauf choix explicite).

* **Bibliothèques CDN uniquement** (chargées par `<script src="...">` en fin de `<body>`, juste avant nos scripts) :

  * **Chart.js** : 5 graphiques du Dashboard.

  * **SweetAlert2** : modals de confirmation de suppression et alertes de succès/erreur.

  * **jsPDF** : export PDF de la fiche détaillée d'une entité.

  * **Font Awesome** *(optionnel)* : icônes simples dans la navbar/sidebar/boutons.

### Règles de code obligatoires (style Pr. Salma SAMMAH)

* **Identifiants, commentaires et `console.log` en français**, en camelCase (`listeVehicules`, `vehiculesFiltres`, `creerLigneTableau`).

* **`const` par défaut**, `let` uniquement si la valeur change. Jamais de `var`.

* **Script en fin de `<body>`**, sans wrapper `DOMContentLoaded` et sans `import`/`export`.

* **Manipulation DOM explicite :**

  * Sélection : `document.getElementById(...)`, `document.querySelectorAll(...)`.

  * Création : `document.createElement(...)`, `textContent`, `appendChild(...)`.

  * `innerHTML = ""` **uniquement pour vider** un conteneur avant de le reconstruire (jamais de concaténation HTML pour injecter des données).

  * Conversion explicite : `Number(...)` pour tout nombre lu depuis un champ ou une cellule.

* **Manipulation de tableaux/objets (boîte à outils TP3) :** `map`, `filter`, `reduce`, `find`, `[...tableau].sort(...)` (copie avant tri pour ne pas muter la source), `slice` (pagination), `structuredClone(...)` (copie profonde si besoin).

* **Pas de syntaxe « magique »** : pas de destructuring complexe, pas de chaînage optionnel (`?.`), pas de one-liner illisible. Une instruction par ligne, variables intermédiaires nommées.

* **Commentaires numérotés & traces console** : découper en `// EX1`, `// Question 1`... avec un `console.log("Libellé :", valeur);` en français à la fin de chaque bloc clé.

* **HTML & accessibilité :** `lang="fr"` (piloté ensuite par i18n), `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, un `<label for="..." class="champ">` pour chaque champ, attributs natifs (`required`, `type="email"`, `minlength`, etc.), attribut `alt` renseigné sur chaque `<img>`, indentation 4 espaces.

## 3. Arborescence & Ordre Strict de Chargement des Scripts

Structure plate et lisible, calquée sur les TPs :

```
parc-auto/
├── index.html          # Page de connexion (Login)
├── app.html            # Interface principale (Navbar + Sidebar + Vues SPA)
├── style.css           # Feuille de style unique (palette de la prof + Dark Mode + RTL)
└── js/
    ├── donnees.js      # Données initiales (utilisateurs + seed des 5 entités) & localStorage
    ├── i18n.js         # Dictionnaire FR / AR / EN + appliquerLangue() + RTL
    ├── auth.js         # verifierConnexion(), gestion session & rôles, déconnexion
    ├── utils.js        # Fonctions simples : debounce, export CSV, export PDF, formatters
    ├── crud.js         # Logique CRUD générique/lisible (tableau, tri, filtres, pagination, formulaires)
    ├── dashboard.js    # Calcul des 6 KPI + création/mise à jour des 5 graphiques Chart.js
    └── app.js          # Point d'entrée qui orchestre la navigation et charge la vue active
```

### Ordre obligatoire des `<script>` (pas de modules = scope global partagé)

Comme il n'y a **ni `import`/`export` ni `DOMContentLoaded`**, l'ordre des balises `<script>` en fin de `<body>` est **figé et critique** (à recopier en commentaire en haut de `app.js`) :

* **Sur `index.html` (Login) :**
  1. SweetAlert2 (CDN)
  2. `js/donnees.js` (`utilisateurs`, `chargerOuInitialiser`)
  3. `js/i18n.js` (`traductions`, `appliquerLangue`)
  4. `js/auth.js` (`verifierConnexion`, branchement du formulaire login)

* **Sur `app.html` (Application) :**
  1. Chart.js (CDN)
  2. SweetAlert2 (CDN)
  3. jsPDF (CDN)
  4. `js/donnees.js` (classes ES6, données seed, lecture/écriture `localStorage`)
  5. `js/i18n.js` (`traductions`, `appliquerLangue`)
  6. `js/utils.js` (`debounce`, `exporterCSV`, `exporterPDF`, `trouverNomLie`, `estReferencePar`)
  7. `js/auth.js` (vérification de `"session"`, déconnexion, `estAdmin()`)
  8. `js/crud.js` (moteur CRUD, tri, filtres, pagination, intégrité référentielle)
  9. `js/dashboard.js` (6 KPI, 5 graphiques Chart.js, filtres globaux)
  10. `js/app.js` (navigation Sidebar, Dark Mode, bouton Reset, chargement initial)

### Convention anti-collision de noms (scope global)

* Un seul nom global **unique et descriptif par fichier** (ex. `donneesParc`, `etatCrud`, `instancesGraphiques`).
* Jamais de variable globale générique comme `liste`, `data`, `resultat`, `titre` ou `afficherErreur` : préfixer par le domaine (`afficherErreurConnexion`, `afficherErreurChamp`, `listeVehicules`).
* Les variables temporaires de calcul restent locales à l'intérieur des fonctions.

## 4. Spécifications UI & Charte Graphique

### Palette officielle (reprise de `REFERENCE_BIBLE.md` §5)

| Rôle | Mode Clair (défaut) | Mode Sombre (bonus +0.5 pt) |
| :--- | :--- | :--- |
| Couleur principale (titres, en-têtes, boutons) | `#00843d` | `#00a651` |
| Hover bouton / bordure focus | `#0b502b` / `#00840b` | `#00843d` |
| Fond de page | `#f4f6f8` | `#181a1b` |
| Fond cartes / formulaires / tableaux | `#ffffff` | `#242729` |
| Texte principal | `#333333` | `#e8eaed` |
| Alerte / erreur / suppression | `#dc5f6a` / `red` | `#e57373` |
| Badge en attente / maintenance | `rgb(255, 132, 0)` | `#ffb74d` |
| Police | `Arial, sans-serif` | `Arial, sans-serif` |

### Composants UI & dispositions (écrans)

1. **Page de Login (`index.html`)**

   * Carte centrée (`max-width: 400px`, fond blanc, `border-radius: 8px`, bordure verte en haut ou à gauche).

   * Logo / titre `ParcAuto`, champ email (`id="champEmail"`), mot de passe (`id="champMotDePasse"`), bouton **Se connecter**, zone d'erreur `<p id="erreurConnexion">`.

   * Rappel visuel discret des comptes de démo pour le test en soutenance (`admin@app.com` / `user@app.com`).

2. **Navbar (barre supérieure fixe)**

   * Logo + titre de l'application (`ParcAuto`).

   * Bouton menu burger (sur mobile pour ouvrir/fermer la Sidebar).

   * Nom + badge de rôle de l'utilisateur connecté (`Admin` / `Utilisateur`).

   * Sélecteur de langue `<select id="selecteurLangue">` : `FR`, `AR`, `EN`.

   * Bouton Dark Mode (bonus +0.5 pt) : icône lune/soleil.

   * Bouton **Déconnexion**.

3. **Sidebar (menu latéral responsive)**

   * Liens vers :
     1. Tableau de bord (Dashboard)
     2. Véhicules
     3. Marques / Catégories
     4. Clients
     5. Réservations
     6. Maintenances

   * En bas de Sidebar : bouton **Réinitialiser les données** (remet les données d'origine dans `localStorage` après confirmation SweetAlert2).

4. **Vue Tableau de Bord (Dashboard)**

   * Barre de filtres en haut : filtre **Période** (`Tout`, `Jour`, `Semaine`, `Mois`, `Année`) + filtre **Catégorie** (`Toutes`, `Citadine`, `SUV`, `Berline`, `Utilitaire`).

   * Grille **6 cartes KPI** (style TP4-1 : fond blanc, bordure verte `border-inline-start: 5px solid #00843d` compatible RTL, libellé + chiffre calculé + courte phrase résumé).

   * Grille responsive de **5 graphiques Chart.js** (chacun dans une carte `<section>` contenant un `<h3>` et un `<canvas>`).

5. **Vues CRUD (même gabarit UI pour les 5 entités)**

   * **En-tête :** titre de l'entité + phrase résumé (ex. `"12 véhicules, 3 en maintenance. Valeur estimée : 1 450 000 DH."` — pattern TP4-1 EX2) + boutons **+ Ajouter** (masqué ou désactivé pour le rôle `user`) et **Exporter CSV**.

   * **Barre d'outils :**
     * Recherche temps réel (`input[type="search"]` avec debounce 300 ms).
     * Au moins **2 filtres `<select>`** adaptés à l'entité.
     * Sélecteur de pagination : `10`, `25`, `50` éléments par page.

   * **Tableau HTML `<table>` (`<thead>` + `<tbody>`) :**
     * En-têtes verts `#00843d` texte blanc, cliquables pour le **tri Asc / Desc** (avec indicateur `▲` / `▼`).
     * Lignes zébrées (`tr:nth-child(even)`), survol (`:hover`), badges colorés pour les statuts.
     * Colonne **Actions** : boutons **Détails**, **Modifier**, **Supprimer**.

   * **Barre de pagination :** boutons Précédent / numéros de page / Suivant + compteur `"Affichage 1–10 sur 24"`.

   * **Vue Formulaire (Créer / Modifier) :** carte formulaire style TP1 (labels `.champ` au-dessus, champs pleine largeur, bordure verte au `:focus`, messages d'erreur `<p class="erreurChamp">` sous chaque champ invalide).

   * **Vue Détails :** fiche en lecture seule structurée proprement + photo/visuel avec `alt` (si applicable) + bouton **Exporter PDF** (jsPDF) + bouton **Retour à la liste**.

6. **Compatibilité Arabe RTL (`dir="rtl"`)**

   * Utiliser les propriétés CSS logiques (`border-inline-start`, `margin-inline-start`, `text-align: start`) au lieu de `left`/`right` figés pour que la Sidebar, les bordures de cartes et les alignements se retournent proprement en arabe.

## 5. Spécifications Fonctionnelles Détaillées

### A. Authentification & Rôles

* Comptes par défaut obligatoires stockés dans `const utilisateurs = [...]` :
  * **Admin :** `admin@app.com` / `admin123` (`role: "admin"`) — accès complet (CRUD + réinitialisation).
  * **Utilisateur :** `user@app.com` / `user123` (`role: "user"`) — lecture, recherche, filtres, détails, exports CSV/PDF.

* Vérification via `utilisateurs.find(...)` dans `verifierConnexion(email, motDePasse)`.

* Session enregistrée dans `localStorage` sous la clé `"session"`. Redirection automatique vers `index.html` si aucune session n'est trouvée à l'ouverture de `app.html`.

* Déconnexion = `localStorage.removeItem("session")` + retour sur `index.html`.

* **Limite assumée (à mentionner en soutenance) :** l'authentification côté client (`localStorage` + identifiants en clair) est une limite inhérente au cahier des charges sans backend. Ne pas perdre de temps à bricoler du faux chiffrement ou du hashing côté client ; l'expliquer lucidement si le jury pose la question.

### B. Les 5 Entités CRUD (Modèles de données)

Toutes les entités sont stockées dans `localStorage` (format JSON) et initialisées automatiquement depuis `donnees.js` au premier lancement. Chaque entité propose **12 à 15 enregistrements réalistes** au démarrage pour que la pagination, les filtres et les graphiques soient parlants.

| Entité | Clé `localStorage` | Champs principaux | 2 Filtres obligatoires (min.) |
| :--- | :--- | :--- | :--- |
| **1. Véhicules** (`vehicules`) | `parc_vehicules` | `id`, `immatriculation`, `marqueId`, `modele`, `categorie` (`Citadine`/`SUV`/`Berline`/`Utilitaire`), `annee`, `carburant` (`Diesel`/`Essence`/`Hybride`/`Électrique`), `kilometrage`, `prixJour` (DH), `statut` (`Disponible`/`Loué`/`Maintenance`) | `statut` + `categorie` |
| **2. Marques** (`marques`) | `parc_marques` | `id`, `nom`, `paysOrigine`, `segment` (`Économique`/`Standard`/`Premium`), `nombreModeles`, `statut` (`Active`/`Inactive`) | `segment` + `statut` |
| **3. Clients** (`clients`) | `parc_clients` | `id`, `nomComplet`, `email`, `telephone`, `ville`, `typeClient` (`Particulier`/`Entreprise`), `permisNumero`, `dateInscription` | `ville` + `typeClient` |
| **4. Réservations** (`reservations`) | `parc_reservations` | `id`, `vehiculeId`, `clientId`, `dateDebut`, `dateFin`, `nbJours`, `montantTotal` (DH), `statut` (`En cours`/`Terminée`/`Annulée`), `categorie` | `statut` + `categorie` |
| **5. Maintenances** (`maintenances`) | `parc_maintenances` | `id`, `vehiculeId`, `typeIntervention` (`Vidange`/`Pneus`/`Freins`/`Contrôle`/`Réparation`), `dateIntervention`, `cout` (DH), `garage`, `statut` (`Planifiée`/`En cours`/`Terminée`) | `typeIntervention` + `statut` |

### C. Intégrité Référentielle (Règle de Suppression & Affichage)

Pour éviter tout crash (`undefined.modele`) lors d'une démo live :

1. **Bloquer la suppression d'un parent référencé** (via `estReferencePar(entite, id)`) :
   * Impossible de supprimer une **Marque** utilisée par au moins un **Véhicule**.
   * Impossible de supprimer un **Véhicule** référencé dans au moins une **Réservation** ou **Maintenance**.
   * Impossible de supprimer un **Client** référencé dans au moins une **Réservation**.
   * Si bloqué → afficher une alerte SweetAlert2 explicite (*"Impossible de supprimer : ce véhicule est lié à 2 réservation(s)."*).

2. **Fallback défensif à l'affichage** (via `trouverNomLie(tableau, id, champ, libelleFallback)`) :
   * Toujours tester `if (element)` avant d'accéder à une propriété.
   * Si l'enregistrement lié est introuvable, retourner `"Marque supprimée"`, `"Véhicule supprimé"` ou `"Client supprimé"` (jamais planter la vue Liste, Détails ou PDF).

### D. Opérations CRUD obligatoires sur chacune des 5 entités

1. **Créer :** formulaire avec validation HTML5 + validation JS dynamique en temps réel (champs vides, formats email/téléphone/plaque, nombres `> 0`, date fin `>=` date début), message SweetAlert2 de succès.

2. **Lire (Liste) :**
   * Pagination : `10`, `25`, `50` éléments/page (`slice(debut, debut + parPage)`).
   * Tri dynamique Asc/Desc sur toutes les colonnes (`[...liste].sort(...)`).
   * Au moins 2 filtres combinables en temps réel (`filter`).
   * Barre de recherche temps réel avec **debouncing 300 ms**.
   * **Export CSV** de la liste filtrée actuelle (`map` + `join` + téléchargement `Blob`).
   * Boutons d'actions sur chaque ligne : **Détails**, **Modifier**, **Supprimer**.

3. **Détails :** vue dédiée affichant toutes les informations de l'enregistrement (avec résolution sécurisée des noms liés via `trouverNomLie(...)`) + bouton **Export PDF** via `jsPDF`.

4. **Modifier :** même formulaire pré-rempli avec les valeurs existantes, même validation, mise à jour de l'élément dans le tableau et sauvegarde dans `localStorage`.

5. **Supprimer :** vérification d'intégrité référentielle → si libre, modal de confirmation SweetAlert2 explicite (*"Supprimer le véhicule Dacia Logan ?"*), puis suppression via `tableau.filter(e => e.id !== id)`, sauvegarde et réaffichage.

### E. Tableau de Bord (Dashboard)

**Filtres dynamiques globaux :**
* **Période :** `Tout`, `Jour`, `Semaine`, `Mois`, `Année`
* **Catégorie de véhicule :** `Toutes`, `Citadine`, `SUV`, `Berline`, `Utilitaire`
  *(Le changement d'un filtre recalcule les 6 KPI et appelle `graphique.update()` sur les 5 graphiques.)*

**6 Cartes KPI (minimum obligatoire) :**
1. **Total véhicules** (nombre total dans le parc filtré)
2. **Véhicules disponibles** (nombre + pourcentage)
3. **Véhicules en maintenance** (nombre)
4. **Total clients** (nombre inscrits)
5. **Réservations actives** (statut `En cours`)
6. **Chiffre d'affaires estimé (DH)** (`reduce` sur `montantTotal` des réservations filtrées non annulées)

**5 Graphiques Chart.js de types différents (obligatoire) :**
1. **Pie Chart (`pie`)** : Répartition des véhicules par **statut** (`Disponible`, `Loué`, `Maintenance`).
2. **Doughnut Chart (`doughnut`)** : Répartition du parc par **type de carburant** (`Diesel`, `Essence`, `Hybride`, `Électrique`).
3. **Bar Chart (`bar`)** : Nombre de **réservations (ou revenus en DH) par catégorie** (`Citadine`, `SUV`, `Berline`, `Utilitaire`).
4. **Line Chart (`line`)** : Évolution des **revenus mensuels (DH)** sur l'année.
5. **Radar Chart (`radar`)** *(ou Polar Area)* : Répartition des **coûts de maintenance (DH)** par type d'intervention (`Vidange`, `Pneus`, `Freins`, `Contrôle`, `Réparation`).

### F. Internationalisation (i18n) — FR / AR / EN

* Objet unique `const traductions = { fr: { ... }, ar: { ... }, en: { ... } }` (style TP3).
* Fonction `appliquerLangue(codeLangue)` :
  * Met à jour `document.documentElement.lang = codeLangue`.
  * Met à jour `document.documentElement.dir = (codeLangue === "ar") ? "rtl" : "ltr"`.
  * Parcourt les éléments marqués (`data-i18n`) et met à jour `textContent` (ou `placeholder`).
  * Traduit aussi les messages d'erreur de validation, les titres des graphiques, et les modals SweetAlert2.
  * Sauvegarde la langue choisie dans `localStorage` (`"langue"`).

## 6. Stratégie Bonus (+2.0 / 2.0 pts)

Objectif : sécuriser le plafond exact de **+2 pts bonus** avec le minimum d'effort. Les rôles `admin`/`user` étant déjà nécessaires pour les deux comptes imposés, on ne les compte **pas** comme bonus principal :

| Bonus | Points | Implémentation simple & défendable |
| :--- | :--- | :--- |
| **Classes ES6 / POO** | **+1.0 pt** | 2 classes propres dans le style TP3 (`class Vehicule`, `class GestionnaireParc`) avec propriétés en français et méthodes utilisant `this`. |
| **Dark Mode** | **+0.5 pt** | Toggle `document.body.classList.toggle("sombre")` + variables CSS + sauvegarde `localStorage.setItem("theme", ...)`. |
| **Recherche temps réel avec Debouncing** | **+0.5 pt** | `let minuteurRecherche; function rechercherAvecDelai() { clearTimeout(minuteurRecherche); minuteurRecherche = setTimeout(..., 300); }`. |

**Total visé : +2.0 / 2.0 pts.**

## 7. Plan de Réalisation & Gestion du Temps

Le rapport PDF vaut **4 pts** (20 % de la note finale) : **bloque un créneau dédié pour le rapport avant de coder la fin**, pas la veille du rendu (-2 pts/jour de retard).

1. **Étape 1 — Squelette HTML & CSS (`index.html`, `app.html`, `style.css`)** : Login, Navbar, Sidebar, palette `#00843d` / `#f4f6f8` / `Arial`, responsive, classe `.sombre`.
2. **Étape 2 — Données, Classes ES6 & `localStorage` (`donnees.js`)** : Comptes `admin`/`user`, seed réaliste (12+ items par entité), `chargerOuInitialiser()`, `class Vehicule` & `class GestionnaireParc`.
3. **Étape 3 — Utilitaires & Intégrité (`utils.js`)** : `debounce`, `exporterCSV`, `exporterPDF`, `trouverNomLie`, `estReferencePar`.
4. **Étape 4 — Authentification (`auth.js`)** : Validation login, session `localStorage`, protection de `app.html`, déconnexion.
5. **Étape 5 — Moteur CRUD complet (`crud.js`)** : Valider d'abord **1 entité complète (`vehicules`)** bout en bout (liste DOM, recherche debounced, filtres, tri, pagination, Créer/Modifier, Détails + PDF, blocage suppression si référencé, SweetAlert2, CSV), puis brancher les **4 autres entités**.
6. **Étape 6 — Dashboard (`dashboard.js`)** : 6 KPI (`filter`/`reduce`), 5 graphiques Chart.js, filtres Période & Catégorie.
7. **Étape 7 — Internationalisation (`i18n.js`)** : Dictionnaires FR/AR/EN + vérification RTL sur Sidebar et tableaux.
8. **Étape 8 — Tests & Rapport PDF (12–20 pages, 4 pts)** : Validation W3C de toutes les pages HTML (éviter jusqu'à -2 pts), captures d'écran propres, rédaction du rapport et répétition de la démo de **10 min sans PPT**.

## 8. Checklist Finale Avant Rendu

* [ ] `index.html` et `app.html` valides W3C (0 erreur, `alt` sur toutes les images, `<label for>` sur tous les champs)
* [ ] Ordre strict des `<script>` documenté en haut de `app.js` + aucune collision de noms globaux
* [ ] Intégrité référentielle testée (suppression bloquée sur entité liée + fallback `"Supprimé"` si orphelin)
* [ ] Palette & style fidèles à Pr. Salma SAMMAH (`#00843d`, `#f4f6f8`, `Arial`, `createElement`, `const`, français, `console.log` labellisés)
* [ ] Aucun Node.js backend, aucun template complet copié
* [ ] Comptes `admin@app.com`/`admin123` et `user@app.com`/`user123` fonctionnels
* [ ] 5 entités CRUD complètes (Créer, Lire, Détails + PDF, Modifier, Supprimer SweetAlert2)
* [ ] Pagination (10/25/50), tri asc/desc, ≥2 filtres par entité, recherche debounced, export CSV
* [ ] Dashboard avec 6 cartes KPI + 5 types de graphiques Chart.js différents + filtres Période/Catégorie
* [ ] Langues FR (défaut), AR (`dir="rtl"`), EN sauvegardées dans `localStorage`
* [ ] Bonus visés testés : Classes ES6 (+1 pt), Dark Mode (+0.5 pt), Debouncing (+0.5 pt)
* [ ] Rapport PDF (12–20 pages) prêt avant la date limite (éviter -2 pts/jour de retard)
* [ ] Démo 10 min répétée + limite d'auth côté client prête à être mentionnée lucidement à l'oral