// ============================================================
// dashboard.js : les 6 KPI, les 5 graphiques et les filtres
// ============================================================

const instancesGraphiques = {};

// Palette des séries : un bleu qui mène, puis des teintes distinctes pour les catégories
const COULEURS_STATUTS = ["#3b82f6", "#f59e0b", "#f43f5e"];
const COULEURS_CARBURANTS = ["#3b82f6", "#f59e0b", "#8b5cf6", "#06b6d4"];

// Espace les milliers pour lire les montants d'un seul coup d'œil
function formaterNombre(valeur) {
    const nombre = Math.round(Number(valeur) || 0);
    return String(nombre).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Couleurs des graphiques selon le thème actif
function couleurTexteGraphique() {
    return document.body.classList.contains("sombre") ? "#cbd5e1" : "#667085";
}

function couleurGrilleGraphique() {
    return document.body.classList.contains("sombre") ? "rgba(255, 255, 255, 0.08)" : "#eef1f6";
}

function couleurSurfaceGraphique() {
    return document.body.classList.contains("sombre") ? "#161b24" : "#ffffff";
}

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
        if (carte[0] === "vehiculesDisponibles") {
            bloc.classList.add("carte-kpi-badge");
        }
        if (carte[0] === "chiffreAffaires") {
            bloc.classList.add("carte-kpi-accent");
        }
        bloc.appendChild(creerElement("div", "carte-kpi-libelle", traduire("kpi." + carte[0])));
        bloc.appendChild(creerElement("div", "carte-kpi-chiffre", formaterNombre(carte[1])));
        const resume = traduire("kpi.resume." + carte[0], { pourcentage: pourcentage });
        bloc.appendChild(creerElement("div", "carte-kpi-resume", resume));
        grille.appendChild(bloc);
    });
    console.log("KPI tableau de bord :", cartes.length + " cartes");
}

// Texte au centre des anneaux : total et libellé
const pluginCentreDonut = {
    id: "centreDonut",
    afterDraw: function(graphique) {
        if (graphique.config.type !== "doughnut" && graphique.config.type !== "pie") {
            return;
        }
        const meta = graphique.getDatasetMeta(0);
        if (!meta.data || meta.data.length === 0) {
            return;
        }
        const arc = meta.data[0];
        const total = (graphique.data.datasets[0].data || []).reduce(function(somme, valeur) {
            return somme + (Number(valeur) || 0);
        }, 0);
        const ctx = graphique.ctx;
        const taille = Math.max(20, Math.min(30, (arc.innerRadius || 60) * 0.42));
        const couleur = couleurTexteGraphique();
        const couleurSecondaire = document.body.classList.contains("sombre") ? "#8490a3" : "#7c8798";

        ctx.save();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = couleur;
        ctx.font = "800 " + Math.round(taille) + "px Manrope, 'IBM Plex Sans Arabic', sans-serif";
        ctx.fillText(formaterNombre(total), arc.x, arc.y - taille * 0.34);
        ctx.fillStyle = couleurSecondaire;
        ctx.font = "600 " + Math.max(10, Math.round(taille * 0.42)) + "px Manrope, 'IBM Plex Sans Arabic', sans-serif";
        ctx.fillText(traduire("kpi.totalVehicules"), arc.x, arc.y + taille * 0.62);
        ctx.restore();
    }
};

// Légende HTML à points colorés, à côté des anneaux
function remplirLegende(idListe, libelles, valeurs, couleurs) {
    const liste = document.getElementById(idListe);
    if (!liste) {
        return;
    }
    liste.innerHTML = "";
    libelles.forEach(function(libelle, index) {
        const item = creerElement("li");
        const point = creerElement("span", "legende-point");
        point.style.backgroundColor = couleurs[index % couleurs.length];
        item.appendChild(point);
        const texte = creerElement("span", "legende-texte");
        texte.appendChild(creerElement("span", "legende-nom", libelle));
        texte.appendChild(creerElement("span", "legende-valeur", "(" + formaterNombre(valeurs[index]) + ")"));
        item.appendChild(texte);
        liste.appendChild(item);
    });
}

// Créer un graphique une fois puis le mettre à jour
function dessinerGraphique(idCanvas, type, libelles, valeurs, titre, palette) {
    if (typeof Chart === "undefined") {
        return;
    }
    const canvas = document.getElementById(idCanvas);
    if (!canvas) {
        return;
    }
    Chart.defaults.font.family = "Manrope, 'IBM Plex Sans Arabic', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = couleurTexteGraphique();

    const estDonut = type === "doughnut" || type === "pie";
    const estLigne = type === "line";
    const estRadar = type === "radar";
    const surface = couleurSurfaceGraphique();
    const couleurTexte = couleurTexteGraphique();
    const couleurGrille = couleurGrilleGraphique();
    const bleu = "#2f6bff";

    let graphique = instancesGraphiques[idCanvas];
    if (!graphique) {
        const options = {
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: estDonut ? 4 : { top: 4, right: 8, bottom: 0, left: 4 } },
            interaction: estLigne || estRadar
                ? { mode: "index", intersect: false }
                : { mode: "nearest", intersect: true },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: "#0f1728",
                    titleColor: "#ffffff",
                    bodyColor: "#e4e7ec",
                    titleFont: { family: "Manrope, 'IBM Plex Sans Arabic', sans-serif", size: 12, weight: "700" },
                    bodyFont: { family: "Manrope, 'IBM Plex Sans Arabic', sans-serif", size: 12, weight: "500" },
                    padding: 10,
                    cornerRadius: 8,
                    displayColors: estDonut,
                    boxWidth: 8,
                    boxHeight: 8,
                    boxPadding: 4
                }
            }
        };
        if (estDonut) {
            options.cutout = "68%";
            options.plugins.tooltip.callbacks = {
                label: function(contexte) {
                    const total = (contexte.dataset.data || []).reduce(function(somme, valeur) {
                        return somme + (Number(valeur) || 0);
                    }, 0);
                    const valeur = Number(contexte.raw) || 0;
                    const pourcentage = total > 0 ? Math.round(valeur * 100 / total) : 0;
                    return " " + contexte.label + " : " + formaterNombre(valeur) + " (" + pourcentage + " %)";
                }
            };
        } else if (estRadar) {
            options.scales = {
                r: {
                    beginAtZero: true,
                    grid: { color: couleurGrille },
                    angleLines: { color: couleurGrille },
                    ticks: { color: couleurTexte, backdropColor: "transparent", font: { size: 10 } },
                    pointLabels: { color: couleurTexte, font: { size: 11, weight: "600" } }
                }
            };
        } else if (estLigne || type === "bar") {
            options.scales = {
                x: {
                    border: { display: false },
                    grid: { display: false },
                    ticks: { color: couleurTexte, padding: 6, font: { size: 11 }, maxRotation: 0, autoSkip: true }
                },
                y: {
                    beginAtZero: true,
                    border: { display: false },
                    grid: { color: couleurGrille, drawTicks: false },
                    ticks: {
                        color: couleurTexte,
                        padding: 8,
                        font: { size: 11 },
                        callback: function(valeur) {
                            return formaterNombre(valeur);
                        }
                    }
                }
            };
        }
        if (estLigne || estRadar) {
            options.elements = {
                point: {
                    radius: estLigne ? 3.5 : 3,
                    hoverRadius: 5,
                    borderWidth: 2,
                    backgroundColor: surface,
                    borderColor: bleu
                },
                line: { tension: estLigne ? 0.38 : 0, borderWidth: 2.5 }
            };
        }
        if (estLigne) {
            options.plugins.tooltip.callbacks = {
                label: function(contexte) {
                    return " " + contexte.dataset.label + " : " + formaterNombre(contexte.parsed.y) + " DH";
                }
            };
        }
        graphique = new Chart(canvas, {
            type: type,
            data: { labels: [], datasets: [{ data: [] }] },
            options: options,
            plugins: estDonut ? [pluginCentreDonut] : []
        });
        instancesGraphiques[idCanvas] = graphique;
    }

    graphique.data.labels = libelles;
    const serie = graphique.data.datasets[0];
    serie.data = valeurs;
    serie.label = titre;

    if (estDonut) {
        serie.backgroundColor = palette || COULEURS_STATUTS;
        serie.borderColor = surface;
        serie.borderWidth = 3;
        serie.hoverOffset = 4;
        serie.borderRadius = 4;
        serie.spacing = 2;
    } else if (estLigne) {
        const ctx = canvas.getContext("2d");
        const hauteur = canvas.clientHeight || 300;
        const degrade = ctx.createLinearGradient(0, 0, 0, hauteur);
        degrade.addColorStop(0, "rgba(47, 107, 255, 0.22)");
        degrade.addColorStop(1, "rgba(47, 107, 255, 0.01)");
        serie.backgroundColor = degrade;
        serie.borderColor = bleu;
        serie.fill = true;
        serie.pointBackgroundColor = surface;
        serie.pointBorderColor = bleu;
    } else if (type === "bar") {
        serie.backgroundColor = "#3b82f6";
        serie.hoverBackgroundColor = bleu;
        serie.borderRadius = 8;
        serie.borderSkipped = false;
        serie.maxBarThickness = 42;
    } else if (estRadar) {
        serie.backgroundColor = "rgba(47, 107, 255, 0.16)";
        serie.borderColor = bleu;
        serie.pointBackgroundColor = bleu;
        serie.pointBorderColor = surface;
    }

    graphique.update();
}

// Mettre à jour les couleurs des graphiques quand le thème change
function rafraichirCouleursGraphiques() {
    if (typeof Chart === "undefined") {
        return;
    }
    const couleurTexte = couleurTexteGraphique();
    const couleurGrille = couleurGrilleGraphique();
    const surface = couleurSurfaceGraphique();
    Chart.defaults.color = couleurTexte;

    Object.keys(instancesGraphiques).forEach(function(idCanvas) {
        const graphique = instancesGraphiques[idCanvas];
        const type = graphique.config.type;
        const options = graphique.options;

        if (options.plugins && options.plugins.legend && options.plugins.legend.labels) {
            options.plugins.legend.labels.color = couleurTexte;
        }
        if (options.scales) {
            ["x", "y"].forEach(function(axe) {
                if (!options.scales[axe]) {
                    return;
                }
                if (options.scales[axe].ticks) {
                    options.scales[axe].ticks.color = couleurTexte;
                }
                if (options.scales[axe].grid && options.scales[axe].grid.display !== false) {
                    options.scales[axe].grid.color = couleurGrille;
                }
            });
            if (options.scales.r) {
                options.scales.r.ticks.color = couleurTexte;
                options.scales.r.pointLabels.color = couleurTexte;
                options.scales.r.grid.color = couleurGrille;
                options.scales.r.angleLines.color = couleurGrille;
            }
        }

        const serie = graphique.data.datasets[0];
        if (type === "doughnut" || type === "pie") {
            serie.borderColor = surface;
        } else if (type === "line") {
            serie.pointBackgroundColor = surface;
        } else if (type === "radar") {
            serie.pointBorderColor = surface;
        }
        graphique.update();
    });
}

// Afficher les 5 graphiques
function afficherGraphiques(donnees) {
    if (typeof Chart === "undefined") {
        console.log("Graphiques :", "Chart.js indisponible");
        return;
    }

    const statuts = ["Disponible", "Loué", "Maintenance"];
    const libellesStatuts = statuts.map(traduireValeur);
    const valeursStatuts = statuts.map(function(s) {
        return compter(donnees.vehicules, "statut", s);
    });
    dessinerGraphique("graphiqueStatuts", "doughnut", libellesStatuts, valeursStatuts,
        traduire("dashboard.graphique.statuts"), COULEURS_STATUTS);
    remplirLegende("legendeStatuts", libellesStatuts, valeursStatuts, COULEURS_STATUTS);

    const carburants = ["Diesel", "Essence", "Hybride", "Électrique"];
    const libellesCarburants = carburants.map(traduireValeur);
    const valeursCarburants = carburants.map(function(c) {
        return compter(donnees.vehicules, "carburant", c);
    });
    dessinerGraphique("graphiqueCarburants", "doughnut", libellesCarburants, valeursCarburants,
        traduire("dashboard.graphique.carburants"), COULEURS_CARBURANTS);
    remplirLegende("legendeCarburants", libellesCarburants, valeursCarburants, COULEURS_CARBURANTS);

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

// Repeindre les graphiques quand le thème bascule (après le changement de classe du body)
const boutonThemeGraphiques = document.getElementById("btnModeSombre");
if (boutonThemeGraphiques) {
    boutonThemeGraphiques.addEventListener("click", function() {
        window.setTimeout(rafraichirCouleursGraphiques, 0);
    });
}
