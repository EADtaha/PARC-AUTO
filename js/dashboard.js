// ============================================================
// js/dashboard.js — 6 KPI, 5 graphiques et filtres
// Dépend de : donnees.js, i18n.js, crud.js (creerElement), Chart.js
// ============================================================

const instancesGraphiques = {};

// EX1 : Vérifier si une date appartient à la période choisie
function estDansPeriode(dateTexte, periode) {
    if (periode === "tout") {
        return true;
    }
    const aujourdhui = new Date(dateAujourdhui);
    const date = new Date(dateTexte);
    const ecartJours = (aujourdhui - date) / 86400000;
    const memeAnnee = date.getFullYear() === aujourdhui.getFullYear();

    if (periode === "jour") {
        return ecartJours === 0;
    }
    if (periode === "semaine") {
        return ecartJours >= 0 && ecartJours < 7;
    }
    if (periode === "mois") {
        return memeAnnee && date.getMonth() === aujourdhui.getMonth();
    }
    return memeAnnee;
}

// EX2 : Appliquer les filtres Période et Catégorie
function obtenirDonneesFiltrees() {
    const periode = document.getElementById("filtrePeriode").value;
    const categorie = document.getElementById("filtreCategorie").value;
    const parc = chargerOuInitialiser();

    const vehicules = parc.vehicules.filter(function(v) {
        return categorie === "toutes" || v.categorie === categorie;
    });
    const idsVehicules = vehicules.map(function(v) { return v.id; });
    const reservations = parc.reservations.filter(function(r) {
        return idsVehicules.includes(r.vehiculeId) && estDansPeriode(r.dateDebut, periode);
    });
    const maintenances = parc.maintenances.filter(function(m) {
        return idsVehicules.includes(m.vehiculeId) && estDansPeriode(m.dateIntervention, periode);
    });
    const idsClients = reservations.map(function(r) { return r.clientId; });
    const clients = parc.clients.filter(function(c) {
        if (categorie !== "toutes") {
            return idsClients.includes(c.id);
        }
        return estDansPeriode(c.dateInscription, periode);
    });
    return { vehicules: vehicules, reservations: reservations, maintenances: maintenances, clients: clients };
}

function compter(liste, propriete, valeur) {
    return liste.filter(function(e) { return e[propriete] === valeur; }).length;
}

function additionner(liste, propriete) {
    return liste.reduce(function(total, e) { return total + Number(e[propriete]); }, 0);
}

// EX3 : Les 6 cartes KPI
function afficherKpi(donnees) {
    const total = donnees.vehicules.length;
    const disponibles = compter(donnees.vehicules, "statut", "Disponible");
    const pourcentage = total === 0 ? 0 : Math.round(disponibles * 100 / total);
    const valides = donnees.reservations.filter(function(r) { return r.statut !== "Annulée"; });
    const cartes = [
        ["totalVehicules", total],
        ["vehiculesDisponibles", disponibles],
        ["vehiculesMaintenance", compter(donnees.vehicules, "statut", "Maintenance")],
        ["totalClients", donnees.clients.length],
        ["reservationsActives", compter(donnees.reservations, "statut", "En cours")],
        ["chiffreAffaires", additionner(valides, "montantTotal")]
    ];
    const grille = document.getElementById("grilleKpi");
    grille.innerHTML = "";
    cartes.forEach(function(carte) {
        const bloc = creerElement("article", "carte-kpi");
        bloc.appendChild(creerElement("div", "carte-kpi-libelle", traduire("kpi." + carte[0])));
        bloc.appendChild(creerElement("div", "carte-kpi-chiffre", carte[1]));
        const resume = traduire("kpi.resume." + carte[0], { pourcentage: pourcentage });
        bloc.appendChild(creerElement("div", "carte-kpi-resume", resume));
        grille.appendChild(bloc);
    });
}

// EX4 : Créer un graphique une fois, puis le mettre à jour
function dessinerGraphique(idCanvas, type, libelles, valeurs, titre) {
    const couleurs = ["#00843d", "#ff8400", "#dc5f6a", "#2f6fb0", "#8a63c9"];
    let graphique = instancesGraphiques[idCanvas];
    if (!graphique) {
        graphique = new Chart(document.getElementById(idCanvas), {
            type: type,
            data: { labels: [], datasets: [{ data: [] }] },
            options: { responsive: true, maintainAspectRatio: false }
        });
        instancesGraphiques[idCanvas] = graphique;
    }
    graphique.data.labels = libelles;
    const serie = graphique.data.datasets[0];
    serie.data = valeurs;
    serie.label = titre;
    serie.backgroundColor = type === "line" || type === "radar" ? "rgba(0, 132, 61, 0.25)" : couleurs;
    serie.borderColor = "#00843d";
    graphique.update();
}

// EX5 : Les 5 graphiques
function afficherGraphiques(donnees) {
    const statuts = ["Disponible", "Loué", "Maintenance"];
    dessinerGraphique("graphiqueStatuts", "pie", statuts.map(traduireValeur), statuts.map(function(s) {
        return compter(donnees.vehicules, "statut", s);
    }), traduire("dashboard.graphique.statuts"));

    const carburants = ["Diesel", "Essence", "Hybride", "Électrique"];
    dessinerGraphique("graphiqueCarburants", "doughnut", carburants.map(traduireValeur), carburants.map(function(c) {
        return compter(donnees.vehicules, "carburant", c);
    }), traduire("dashboard.graphique.carburants"));

    const categories = ["Citadine", "SUV", "Berline", "Utilitaire"];
    dessinerGraphique("graphiqueReservationsCategorie", "bar", categories.map(traduireValeur), categories.map(function(c) {
        return compter(donnees.reservations, "categorie", c);
    }), traduire("dashboard.graphique.reservationsCategorie"));

    const mois = ["janvier", "fevrier", "mars", "avril", "mai", "juin",
        "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
    const annee = new Date(dateAujourdhui).getFullYear();
    const revenus = mois.map(function(nom, index) {
        const duMois = donnees.reservations.filter(function(r) {
            const date = new Date(r.dateDebut);
            return r.statut !== "Annulée" && date.getFullYear() === annee && date.getMonth() === index;
        });
        return additionner(duMois, "montantTotal");
    });
    dessinerGraphique("graphiqueRevenusMensuels", "line", mois.map(function(m) {
        return traduire("mois." + m);
    }), revenus, traduire("dashboard.graphique.revenusmensuels"));

    const types = ["Vidange", "Pneus", "Freins", "Contrôle", "Réparation"];
    dessinerGraphique("graphiqueCoutsMaintenance", "radar", types.map(traduireValeur), types.map(function(t) {
        const duType = donnees.maintenances.filter(function(m) { return m.typeIntervention === t; });
        return additionner(duType, "cout");
    }), traduire("dashboard.graphique.coutsMaintenance"));
}

function afficherDashboard() {
    const donnees = obtenirDonneesFiltrees();
    afficherKpi(donnees);
    afficherGraphiques(donnees);
    console.log("Tableau de bord mis à jour :", donnees.vehicules.length + " véhicules");
}

document.getElementById("filtrePeriode").addEventListener("change", afficherDashboard);
document.getElementById("filtreCategorie").addEventListener("change", afficherDashboard);
