// ============================================================
// dashboard.js : les 6 KPI, les 5 graphiques et les filtres
// ============================================================

const instancesGraphiques = {};

// Vérifier si une date est dans la période choisie
function parserDateLocale(dateTexte) {
    if (typeof dateTexte !== "string" || dateTexte.length < 10) {
        return null;
    }
    const morceaux = dateTexte.slice(0, 10).split("-");
    const date = new Date(Number(morceaux[0]), Number(morceaux[1]) - 1, Number(morceaux[2]));
    if (isNaN(date.getTime())) {
        return null;
    }
    return date;
}

function estDansPeriode(dateTexte, periode) {
    if (periode === "tout") {
        return true;
    }
    const date = parserDateLocale(dateTexte);
    if (date === null) {
        return false;
    }

    // on met la date d'aujourd'hui à minuit pour comparer seulement les jours
    const maintenant = new Date();
    const aujourdhui = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate());
    const ecartJours = Math.round((aujourdhui - date) / 86400000);
    const memeAnnee = date.getFullYear() === aujourdhui.getFullYear();

    if (periode === "jour") {
        return ecartJours === 0;
    }
    if (periode === "semaine") {
        // les 7 derniers jours, aujourd'hui compris
        return ecartJours >= 0 && ecartJours < 7;
    }
    if (periode === "mois") {
        return memeAnnee && date.getMonth() === aujourdhui.getMonth();
    }
    return memeAnnee;
}

// Filtrer les données selon la période et la catégorie
function obtenirDonneesFiltrees() {
    const periode = document.getElementById("filtrePeriode").value;
    const categorie = document.getElementById("filtreCategorie").value;
    const parc = chargerOuInitialiser();

    const vehicules = parc.vehicules.filter(function(v) {
        return categorie === "toutes" || v.categorie === categorie;
    });
    const idsVehicules = vehicules.map(function(v) {
        return v.id;
    });
    const reservations = parc.reservations.filter(function(r) {
        return idsVehicules.includes(r.vehiculeId) && estDansPeriode(r.dateDebut, periode);
    });
    const maintenances = parc.maintenances.filter(function(m) {
        return idsVehicules.includes(m.vehiculeId) && estDansPeriode(m.dateIntervention, periode);
    });
    const clients = parc.clients.filter(function(c) {
        if (categorie !== "toutes") {
            const idsClients = reservations.map(function(r) {
                return r.clientId;
            });
            return idsClients.includes(c.id);
        }
        return estDansPeriode(c.dateInscription, periode);
    });
    return {
        vehicules: vehicules,
        reservations: reservations,
        maintenances: maintenances,
        clients: clients
    };
}

// Fonctions pour compter et additionner
function compter(liste, propriete, valeur) {
    return liste.filter(function(e) {
        return e[propriete] === valeur;
    }).length;
}

function additionner(liste, propriete) {
    return liste.reduce(function(total, e) {
        return total + Number(e[propriete]);
    }, 0);
}

// Afficher les 6 cartes KPI
function afficherKpi(donnees) {
    const total = donnees.vehicules.length;
    const disponibles = compter(donnees.vehicules, "statut", "Disponible");
    const pourcentage = total === 0 ? 0 : Math.round(disponibles * 100 / total);
    const valides = donnees.reservations.filter(function(r) {
        return r.statut !== "Annulée";
    });
    const cartes = [
        ["totalVehicules", total],
        ["vehiculesDisponibles", disponibles],
        ["vehiculesMaintenance", compter(donnees.vehicules, "statut", "Maintenance")],
        ["totalClients", donnees.clients.length],
        ["reservationsActives", compter(donnees.reservations, "statut", "En cours")],
        ["chiffreAffaires", additionner(valides, "montantTotal")]
    ];
    const grille = document.getElementById("grilleKpi");
    if (!grille) {
        return;
    }
    grille.innerHTML = "";
    cartes.forEach(function(carte) {
        const bloc = creerElement("article", "carte-kpi");
        bloc.appendChild(creerElement("div", "carte-kpi-libelle", traduire("kpi." + carte[0])));
        bloc.appendChild(creerElement("div", "carte-kpi-chiffre", carte[1]));
        const resume = traduire("kpi.resume." + carte[0], { pourcentage: pourcentage });
        bloc.appendChild(creerElement("div", "carte-kpi-resume", resume));
        grille.appendChild(bloc);
    });
    console.log("KPI tableau de bord :", cartes.length + " cartes");
}

// Créer un graphique une fois puis le mettre à jour
function dessinerGraphique(idCanvas, type, libelles, valeurs, titre) {
    if (typeof Chart === "undefined") {
        return;
    }
    const canvas = document.getElementById(idCanvas);
    if (!canvas) {
        return;
    }
    const couleurs = ["#00843d", "#ff8400", "#dc5f6a", "#2f6fb0", "#8a63c9"];
    const couleurTexte = document.body.classList.contains("sombre") ? "#e5e9ed" : "#333333";
    let graphique = instancesGraphiques[idCanvas];
    if (!graphique) {
        const options = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: type !== "radar",
                    labels: { color: couleurTexte }
                }
            }
        };
        if (type === "radar") {
            options.scales = {
                r: {
                    beginAtZero: true,
                    ticks: { color: couleurTexte, backdropColor: "transparent" },
                    pointLabels: { color: couleurTexte }
                }
            };
        } else if (type === "bar" || type === "line") {
            options.scales = {
                x: { ticks: { color: couleurTexte } },
                y: { beginAtZero: true, ticks: { color: couleurTexte } }
            };
        }
        graphique = new Chart(canvas, {
            type: type,
            data: { labels: [], datasets: [{ data: [] }] },
            options: options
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

// Afficher les 5 graphiques
function afficherGraphiques(donnees) {
    if (typeof Chart === "undefined") {
        console.log("Graphiques :", "Chart.js indisponible");
        return;
    }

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
    const annee = new Date().getFullYear();
    const revenus = mois.map(function(nom, index) {
        const duMois = donnees.reservations.filter(function(r) {
            const date = parserDateLocale(r.dateDebut);
            return r.statut !== "Annulée" && date !== null && date.getFullYear() === annee && date.getMonth() === index;
        });
        return additionner(duMois, "montantTotal");
    });
    dessinerGraphique("graphiqueRevenusMensuels", "line", mois.map(function(m) {
        return traduire("mois." + m);
    }), revenus, traduire("dashboard.graphique.revenusmensuels"));

    const types = ["Vidange", "Pneus", "Freins", "Contrôle", "Réparation"];
    dessinerGraphique("graphiqueCoutsMaintenance", "radar", types.map(traduireValeur), types.map(function(t) {
        const duType = donnees.maintenances.filter(function(m) {
            return m.typeIntervention === t;
        });
        return additionner(duType, "cout");
    }), traduire("dashboard.graphique.coutsMaintenance"));
}

// Mettre à jour tout le dashboard
function afficherDashboard() {
    if (!document.getElementById("filtrePeriode") || !document.getElementById("filtreCategorie")) {
        return;
    }
    const donnees = obtenirDonneesFiltrees();
    afficherKpi(donnees);
    afficherGraphiques(donnees);
    console.log("Tableau de bord mis à jour :", donnees.vehicules.length + " véhicules");
}

// Recalculer quand un filtre change
document.getElementById("filtrePeriode").addEventListener("change", afficherDashboard);
document.getElementById("filtreCategorie").addEventListener("change", afficherDashboard);
