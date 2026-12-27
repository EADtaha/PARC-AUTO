// ============================================================
// js/crud.js — Un seul moteur CRUD pour les 5 entités
// Dépend de : donnees.js, i18n.js, utils.js, auth.js
// ============================================================

// EX1 : Fonction d'aide pour créer un élément HTML
function creerElement(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) {
        element.className = classe;
    }
    if (texte !== undefined) {
        element.textContent = texte;
    }
    return element;
}

function creerBouton(texte, classe, action) {
    const bouton = creerElement("button", "btn btn-sm " + classe, texte);
    bouton.type = "button";
    bouton.addEventListener("click", action);
    return bouton;
}

// EX2 : Configuration de chaque entité
// champ = { nom, type, options, lien }
const configurationCrud = {
    vehicules: {
        suffixe: "Vehicules", bouton: "Vehicule", unite: "vehicule", cleNom: "modele",
        filtres: { filtreStatutVehicules: "statut", filtreCategorieVehicules: "categorie" },
        champs: [
            { nom: "immatriculation", type: "plaque" },
            { nom: "marque", cle: "marqueId", type: "lien", lien: "marques", champLie: "nom" },
            { nom: "modele", type: "text" },
            { nom: "categorie", type: "liste", options: ["Citadine", "SUV", "Berline", "Utilitaire"] },
            { nom: "annee", type: "annee" },
            { nom: "carburant", type: "liste", options: ["Diesel", "Essence", "Hybride", "Électrique"] },
            { nom: "kilometrage", type: "number" },
            { nom: "prixJour", type: "number" },
            { nom: "statut", type: "liste", options: ["Disponible", "Loué", "Maintenance"] }
        ]
    },
    marques: {
        suffixe: "Marques", bouton: "Marque", unite: "marque", cleNom: "nom",
        filtres: { filtreSegmentMarques: "segment", filtreStatutMarques: "statut" },
        champs: [
            { nom: "nom", type: "text" },
            { nom: "paysOrigine", type: "text" },
            { nom: "segment", type: "liste", options: ["Économique", "Standard", "Premium"] },
            { nom: "nombreModeles", type: "number" },
            { nom: "statut", type: "liste", options: ["Active", "Inactive"] }
        ]
    },
    clients: {
        suffixe: "Clients", bouton: "Client", unite: "client", cleNom: "nomComplet",
        filtres: { filtreVilleClients: "ville", filtreTypeClient: "typeClient" },
        champs: [
            { nom: "nomComplet", type: "text" },
            { nom: "email", type: "email" },
            { nom: "telephone", type: "telephone" },
            { nom: "ville", type: "text" },
            { nom: "typeClient", type: "liste", options: ["Particulier", "Entreprise"] },
            { nom: "permisNumero", type: "text" },
            { nom: "dateInscription", type: "date" }
        ]
    },
    reservations: {
        suffixe: "Reservations", bouton: "Reservation", unite: "reservation", cleNom: "id",
        filtres: { filtreStatutReservations: "statut", filtreCategorieReservations: "categorie" },
        champs: [
            { nom: "vehicule", cle: "vehiculeId", type: "lien", lien: "vehicules", champLie: "modele" },
            { nom: "client", cle: "clientId", type: "lien", lien: "clients", champLie: "nomComplet" },
            { nom: "dateDebut", type: "date" },
            { nom: "dateFin", type: "date" },
            { nom: "statut", type: "liste", options: ["En cours", "Terminée", "Annulée"] },
            { nom: "categorie", type: "calcul" },
            { nom: "nbJours", type: "calcul" },
            { nom: "montantTotal", type: "calcul" }
        ]
    },
    maintenances: {
        suffixe: "Maintenances", bouton: "Maintenance", unite: "maintenance", cleNom: "typeIntervention",
        filtres: { filtreTypeIntervention: "typeIntervention", filtreStatutMaintenances: "statut" },
        champs: [
            { nom: "vehicule", cle: "vehiculeId", type: "lien", lien: "vehicules", champLie: "modele" },
            { nom: "typeIntervention", type: "liste", options: ["Vidange", "Pneus", "Freins", "Contrôle", "Réparation"] },
            { nom: "dateIntervention", type: "date" },
            { nom: "cout", type: "number" },
            { nom: "garage", type: "text" },
            { nom: "statut", type: "liste", options: ["Planifiée", "En cours", "Terminée"] }
        ]
    }
};

// Page et tri actuels de chaque entité
const etatCrud = {};
Object.keys(configurationCrud).forEach(function(entite) {
    etatCrud[entite] = { page: 1, colonne: "id", sens: 1 };
});

function cleDuChamp(champ) {
    return champ.cle || champ.nom;
}

// Valeur affichée : nom lié, valeur traduite ou valeur brute
function valeurAffichee(champ, element) {
    const valeur = element[cleDuChamp(champ)];
    if (champ.type === "lien") {
        const liste = gestionnaireParc.charger(champ.lien);
        return trouverNomLie(liste, valeur, champ.champLie, "—");
    }
    if (champ.type === "liste" || champ.nom === "categorie") {
        return traduireValeur(valeur);
    }
    return valeur;
}

// EX3 : Recherche + filtres + tri
function obtenirListeFiltree(entite) {
    const config = configurationCrud[entite];
    const etat = etatCrud[entite];
    const texte = document.getElementById("recherche" + config.suffixe).value.trim().toLowerCase();

    const liste = gestionnaireParc.charger(entite).filter(function(element) {
        const filtresOk = Object.keys(config.filtres).every(function(idFiltre) {
            const choix = document.getElementById(idFiltre).value;
            return choix === "" || element[config.filtres[idFiltre]] === choix;
        });
        const contenu = config.champs.map(function(champ) {
            return valeurAffichee(champ, element);
        }).join(" ").toLowerCase();
        return filtresOk && contenu.includes(texte);
    });

    const champTri = config.champs.find(function(champ) {
        return champ.nom === etat.colonne;
    });
    return liste.sort(function(a, b) {
        const valeurA = champTri ? valeurAffichee(champTri, a) : a.id;
        const valeurB = champTri ? valeurAffichee(champTri, b) : b.id;
        return String(valeurA).localeCompare(String(valeurB), undefined, { numeric: true }) * etat.sens;
    });
}

// EX4 : Afficher le tableau et la pagination
function afficherListe(entite) {
    const config = configurationCrud[entite];
    const etat = etatCrud[entite];
    const liste = obtenirListeFiltree(entite);
    const parPage = Number(document.getElementById("pagination" + config.suffixe).value);
    const nombrePages = Math.max(1, Math.ceil(liste.length / parPage));
    etat.page = Math.min(etat.page, nombrePages);
    const debut = (etat.page - 1) * parPage;
    const elementsPage = liste.slice(debut, debut + parPage);

    // En-tête cliquable pour le tri
    const enTete = document.getElementById("enTete" + config.suffixe);
    enTete.innerHTML = "";
    const ligneTitre = creerElement("tr");
    const colonnes = ["id"].concat(config.champs.map(function(champ) { return champ.nom; }));
    colonnes.forEach(function(nom) {
        let fleche = "";
        if (etat.colonne === nom) {
            fleche = etat.sens === 1 ? " ▲" : " ▼";
        }
        const cellule = creerElement("th", "", traduire("champ." + nom) + fleche);
        cellule.style.cursor = "pointer";
        cellule.addEventListener("click", function() {
            etat.sens = etat.colonne === nom ? -etat.sens : 1;
            etat.colonne = nom;
            afficherListe(entite);
        });
        ligneTitre.appendChild(cellule);
    });
    ligneTitre.appendChild(creerElement("th", "col-actions", traduire("champ.actions")));
    enTete.appendChild(ligneTitre);

    // Lignes
    const corps = document.getElementById("corps" + config.suffixe);
    corps.innerHTML = "";
    elementsPage.forEach(function(element) {
        const ligne = creerElement("tr");
        ligne.appendChild(creerElement("td", "", element.id));
        config.champs.forEach(function(champ) {
            ligne.appendChild(creerElement("td", "", valeurAffichee(champ, element)));
        });
        const celluleActions = creerElement("td", "col-actions");
        const groupe = creerElement("div", "actions-groupe");
        groupe.appendChild(creerBouton(traduire("crud.details"), "btn-teinte", function() {
            afficherDetails(entite, element.id);
        }));
        if (estAdmin()) {
            groupe.appendChild(creerBouton(traduire("crud.modifier"), "btn-principal", function() {
                afficherFormulaire(entite, element.id);
            }));
            groupe.appendChild(creerBouton(traduire("crud.supprimer"), "btn-supprimer", function() {
                supprimerElement(entite, element.id);
            }));
        }
        celluleActions.appendChild(groupe);
        ligne.appendChild(celluleActions);
        corps.appendChild(ligne);
    });
    if (liste.length === 0) {
        const ligneVide = creerElement("tr");
        const celluleVide = creerElement("td", "etat-vide", traduire("crud.aucunResultat"));
        celluleVide.colSpan = colonnes.length + 1;
        ligneVide.appendChild(celluleVide);
        corps.appendChild(ligneVide);
    }

    // Pagination
    document.getElementById("resume" + config.suffixe).textContent =
        liste.length + " — " + traduire(entite + ".titre");
    document.getElementById("compteur" + config.suffixe).textContent = traduire("crud.compteur", {
        debut: liste.length === 0 ? 0 : debut + 1,
        fin: debut + elementsPage.length,
        total: liste.length
    });
    const zone = document.getElementById("boutonsPagination" + config.suffixe);
    zone.innerHTML = "";
    for (let numero = 1; numero <= nombrePages; numero++) {
        const classe = numero === etat.page ? "btn-principal" : "btn-teinte";
        zone.appendChild(creerBouton(String(numero), classe, function() {
            etat.page = numero;
            afficherListe(entite);
        }));
    }
}

// EX5 : Validation d'un champ (retourne la clé de l'erreur, ou "")
function validerChamp(champ, valeur, valeurs, entite, id) {
    if (valeur === "") {
        return champ.type === "lien" || champ.type === "liste" ? "crud.erreur.selection" : "crud.erreur.obligatoire";
    }
    if (champ.type === "email" && !emailValide(valeur)) {
        return "crud.erreur.email";
    }
    if (champ.type === "telephone" && !/^0[567]\d{8}$/.test(valeur)) {
        return "crud.erreur.telephone";
    }
    if (champ.type === "plaque") {
        if (!/^\d{1,5}-[A-Z]-\d{1,2}$/.test(valeur)) {
            return "crud.erreur.plaque";
        }
        const doublon = gestionnaireParc.charger(entite).some(function(element) {
            return element.immatriculation === valeur && element.id !== id;
        });
        if (doublon) {
            return "crud.erreur.doublon";
        }
    }
    if (champ.type === "number" && !(Number(valeur) > 0)) {
        return "crud.erreur.nombrePositif";
    }
    if (champ.type === "annee" && !(Number(valeur) >= 1990 && Number(valeur) <= new Date().getFullYear())) {
        return "crud.erreur.annee";
    }
    if (champ.nom === "dateFin" && valeur < valeurs.dateDebut) {
        return "crud.erreur.dates";
    }
    return "";
}

// EX6 : Formulaire créer / modifier
function afficherFormulaire(entite, id) {
    if (!estAdmin()) {
        return;
    }
    const config = configurationCrud[entite];
    const ancien = gestionnaireParc.charger(entite).find(function(element) {
        return element.id === id;
    });
    const conteneur = document.getElementById("conteneurFormulaire");
    conteneur.innerHTML = "";

    const formulaire = creerElement("form", "formulaire-carte");
    formulaire.noValidate = true;
    const titre = (ancien ? "crud.modif." : "crud.ajout.") + entite;
    formulaire.appendChild(creerElement("h2", "", traduire(titre)));
    const grille = creerElement("div", "grille-champs");
    const champsSaisis = config.champs.filter(function(champ) { return champ.type !== "calcul"; });
    const saisies = {};

    champsSaisis.forEach(function(champ) {
        const groupe = creerElement("div", "champ-groupe");
        const etiquette = creerElement("label", "champ", traduire("champ." + champ.nom));
        etiquette.htmlFor = "saisie-" + champ.nom;
        let saisie;
        if (champ.type === "liste" || champ.type === "lien") {
            saisie = creerElement("select", "champ-saisie");
            let choix = [];
            if (champ.type === "liste") {
                choix = champ.options.map(function(o) { return { valeur: o, texte: traduireValeur(o) }; });
            } else {
                choix = gestionnaireParc.charger(champ.lien).map(function(o) {
                    return { valeur: o.id, texte: o[champ.champLie] };
                });
            }
            [{ valeur: "", texte: "—" }].concat(choix).forEach(function(o) {
                const option = creerElement("option", "", o.texte);
                option.value = o.valeur;
                saisie.appendChild(option);
            });
        } else {
            saisie = creerElement("input", "champ-saisie");
            saisie.type = champ.type === "date" || champ.type === "email" ? champ.type : "text";
        }
        saisie.id = "saisie-" + champ.nom;
        saisie.required = true;
        saisie.value = ancien ? ancien[cleDuChamp(champ)] : "";
        const erreur = creerElement("p", "erreurChamp");
        saisies[champ.nom] = { champ: champ, saisie: saisie, erreur: erreur };
        saisie.addEventListener("input", function() {
            verifier(champ.nom);
        });
        groupe.appendChild(etiquette);
        groupe.appendChild(saisie);
        groupe.appendChild(erreur);
        grille.appendChild(groupe);
    });

    function lireValeurs() {
        const valeurs = {};
        Object.keys(saisies).forEach(function(nom) {
            valeurs[nom] = saisies[nom].saisie.value.trim();
        });
        return valeurs;
    }

    function verifier(nom) {
        const valeurs = lireValeurs();
        const cle = validerChamp(saisies[nom].champ, valeurs[nom], valeurs, entite, id);
        saisies[nom].erreur.textContent = cle === "" ? "" : traduire(cle);
        saisies[nom].erreur.classList.toggle("visible", cle !== "");
        saisies[nom].saisie.classList.toggle("invalide", cle !== "");
        return cle === "";
    }

    const actions = creerElement("div", "formulaire-actions");
    const enregistrer = creerElement("button", "btn btn-principal", traduire("crud.enregistrer"));
    enregistrer.type = "submit";
    actions.appendChild(enregistrer);
    actions.appendChild(creerBouton(traduire("crud.annuler"), "btn-teinte", function() {
        afficherVue(entite);
    }));

    formulaire.appendChild(grille);
    formulaire.appendChild(actions);
    formulaire.addEventListener("submit", function(evenement) {
        evenement.preventDefault();
        // map vérifie tous les champs pour afficher toutes les erreurs
        const resultats = Object.keys(saisies).map(verifier);
        if (resultats.includes(false)) {
            return;
        }
        enregistrerElement(entite, ancien, lireValeurs());
    });
    conteneur.appendChild(formulaire);
    montrerSection("vueFormulaire");
}

function enregistrerElement(entite, ancien, valeurs) {
    const liste = gestionnaireParc.charger(entite);
    // On garde les anciennes propriétés (ex. photo)
    const element = Object.assign({}, ancien);
    element.id = ancien ? ancien.id : genererNouvelId(liste);

    configurationCrud[entite].champs.forEach(function(champ) {
        if (champ.type === "calcul") {
            return;
        }
        const estNombre = ["number", "annee", "lien"].includes(champ.type);
        element[cleDuChamp(champ)] = estNombre ? Number(valeurs[champ.nom]) : valeurs[champ.nom];
    });

    // Réservation : jours, montant et catégorie calculés
    if (entite === "reservations") {
        const vehicule = gestionnaireParc.charger("vehicules").find(function(v) {
            return v.id === element.vehiculeId;
        });
        const difference = new Date(element.dateFin) - new Date(element.dateDebut);
        element.nbJours = Math.max(1, Math.round(difference / 86400000));
        element.montantTotal = element.nbJours * vehicule.prixJour;
        element.categorie = vehicule.categorie;
    }

    const nouvelleListe = ancien
        ? liste.map(function(e) { return e.id === element.id ? element : e; })
        : liste.concat([element]);
    gestionnaireParc.sauvegarder(entite, nouvelleListe);
    Swal.fire({ icon: "success", text: traduire(ancien ? "crud.succes.modification" : "crud.succes.ajout") });
    afficherVue(entite);
}

// EX7 : Détails + export PDF
function afficherDetails(entite, id) {
    const config = configurationCrud[entite];
    const element = gestionnaireParc.charger(entite).find(function(e) { return e.id === id; });
    const conteneur = document.getElementById("conteneurDetails");
    conteneur.innerHTML = "";
    const carte = creerElement("div", "details-carte");
    carte.appendChild(creerElement("h2", "", traduire("details.titre." + entite)));

    if (element.photo) {
        const image = creerElement("img", "photo-vehicule-detail");
        image.src = element.photo;
        image.alt = element.modele;
        carte.appendChild(image);
    }

    const grille = creerElement("div", "details-grille");
    config.champs.forEach(function(champ) {
        const bloc = creerElement("div", "details-champ");
        bloc.appendChild(creerElement("strong", "", traduire("champ." + champ.nom) + " : "));
        bloc.appendChild(creerElement("span", "", valeurAffichee(champ, element)));
        grille.appendChild(bloc);
    });
    carte.appendChild(grille);

    const actions = creerElement("div", "details-actions");
    actions.appendChild(creerBouton(traduire("crud.exporterPDF"), "btn-principal", function() {
        // Le PDF reste en français
        const lignes = config.champs.map(function(champ) {
            const valeur = champ.type === "lien" ? valeurAffichee(champ, element) : element[cleDuChamp(champ)];
            return { libelle: traductions.fr["champ." + champ.nom], valeur: valeur };
        });
        exporterPDF(traductions.fr["details.titre." + entite], lignes, entite + "-" + id);
    }));
    actions.appendChild(creerBouton(traduire("crud.retour"), "btn-teinte", function() {
        afficherVue(entite);
    }));
    carte.appendChild(actions);
    conteneur.appendChild(carte);
    montrerSection("vueDetails");
}

// EX8 : Suppression avec vérification des références
function supprimerElement(entite, id) {
    if (!estAdmin()) {
        return;
    }
    const config = configurationCrud[entite];
    const liste = gestionnaireParc.charger(entite);
    const element = liste.find(function(e) { return e.id === id; });
    const references = estReferencePar(entite, id);

    if (references > 0) {
        Swal.fire({
            icon: "error",
            title: traduire("crud.suppressionBloquee.titre"),
            text: traduire("crud.suppressionBloquee." + config.unite, { n: references })
        });
        return;
    }

    Swal.fire({
        icon: "warning",
        title: traduire("crud.confirmation.suppression.titre"),
        text: traduire("crud.confirmation.suppression.texte", { nom: element[config.cleNom] }),
        showCancelButton: true,
        confirmButtonText: traduire("crud.confirmation.suppression.bouton"),
        cancelButtonText: traduire("crud.annuler")
    }).then(function(reponse) {
        if (reponse.isConfirmed) {
            gestionnaireParc.sauvegarder(entite, liste.filter(function(e) { return e.id !== id; }));
            afficherListe(entite);
            Swal.fire({ icon: "success", text: traduire("crud.succes.suppression") });
        }
    });
}

// EX9 : Brancher recherche, filtres, ajout et export CSV
Object.keys(configurationCrud).forEach(function(entite) {
    const config = configurationCrud[entite];
    function revenirPageUne() {
        etatCrud[entite].page = 1;
        afficherListe(entite);
    }
    document.getElementById("recherche" + config.suffixe)
        .addEventListener("input", debounce(revenirPageUne, 300));
    Object.keys(config.filtres).concat(["pagination" + config.suffixe]).forEach(function(idSelect) {
        document.getElementById(idSelect).addEventListener("change", revenirPageUne);
    });
    document.getElementById("btnAjouter" + config.bouton).addEventListener("click", function() {
        afficherFormulaire(entite);
    });
    document.getElementById("btnExporterCSV" + config.suffixe).addEventListener("click", function() {
        const liste = obtenirListeFiltree(entite);
        if (liste.length === 0) {
            Swal.fire({ icon: "info", text: traduire("crud.exportCSV.vide") });
            return;
        }
        const entetes = config.champs.map(function(champ) { return traduire("champ." + champ.nom); });
        const lignes = liste.map(function(element) {
            return config.champs.map(function(champ) { return valeurAffichee(champ, element); });
        });
        exporterCSV(entite, entetes, lignes);
    });
});
console.log("Moteur CRUD prêt :", Object.keys(configurationCrud).length + " entités");
