// ============================================================
// js/donnees.js — Classes ES6, données initiales et localStorage
// Conforme à REFERENCE_BIBLE.md et cahier_des_charges_parc_auto.md
// ============================================================

// Classes ES6 (Bonus POO +1.0 pt)
class Vehicule {
    constructor(id, immatriculation, marqueId, modele, categorie, annee, carburant, kilometrage, prixJour, statut, photo) {
        this.id = id;
        this.immatriculation = immatriculation;
        this.marqueId = marqueId;
        this.modele = modele;
        this.categorie = categorie;
        this.annee = annee;
        this.carburant = carburant;
        this.kilometrage = kilometrage;
        this.prixJour = prixJour;
        this.statut = statut;
        this.photo = photo || "";
    }

    // Retourne un résumé lisible du véhicule
    decrire() {
        return `${this.modele} (${this.immatriculation}) - ${this.prixJour} DH/jour`;
    }

    // Vérifie si le véhicule est prêt à être loué
    estDisponible() {
        return this.statut === "Disponible";
    }
}

class GestionnaireParc {
    constructor() {
        this.cles = {
            vehicules: "parc_vehicules",
            marques: "parc_marques",
            clients: "parc_clients",
            reservations: "parc_reservations",
            maintenances: "parc_maintenances"
        };
    }

    // Charge une collection depuis localStorage ou initialise avec les données par défaut
    charger(entite) {
        const cle = this.cles[entite];
        const brut = localStorage.getItem(cle);
        if (brut !== null) {
            const liste = JSON.parse(brut);
            // Migration : ajoute les photos aux véhicules enregistrés avant leur ajout
            if (entite === "vehicules") {
                let photosAjoutees = 0;
                for (let i = 0; i < liste.length; i++) {
                    if (!liste[i].photo) {
                        const reference = donneesInitiales.vehicules.find(function(vehicule) {
                            return vehicule.modele === liste[i].modele;
                        });
                        if (reference && reference.photo) {
                            liste[i].photo = reference.photo;
                            photosAjoutees++;
                        }
                    }
                }
                if (photosAjoutees > 0) {
                    localStorage.setItem(cle, JSON.stringify(liste));
                    console.log("Photos ajoutées aux véhicules existants :", photosAjoutees);
                }
                return liste.map(function(v) {
                    return new Vehicule(v.id, v.immatriculation, v.marqueId, v.modele, v.categorie, v.annee, v.carburant, v.kilometrage, v.prixJour, v.statut, v.photo);
                });
            }
            return liste;
        }
        const copie = structuredClone(donneesInitiales[entite]);
        localStorage.setItem(cle, JSON.stringify(copie));
        if (entite === "vehicules") {
            return copie.map(function(v) {
                return new Vehicule(v.id, v.immatriculation, v.marqueId, v.modele, v.categorie, v.annee, v.carburant, v.kilometrage, v.prixJour, v.statut, v.photo);
            });
        }
        return copie;
    }

    // Sauvegarde une collection dans localStorage
    sauvegarder(entite, liste) {
        const cle = this.cles[entite];
        localStorage.setItem(cle, JSON.stringify(liste));
        console.log(`Sauvegarde ${entite} :`, liste.length + " élément(s)");
    }

    // Réinitialise toutes les collections avec les données d'origine
    reinitialiserTout() {
        const noms = Object.keys(this.cles);
        noms.forEach(entite => {
            const copie = structuredClone(donneesInitiales[entite]);
            localStorage.setItem(this.cles[entite], JSON.stringify(copie));
        });
        console.log("Réinitialisation complète :", "données d'origine restaurées");
    }
}

// Compte unique — le propriétaire (gérant) de l'agence
const utilisateurs = [
    { id: 1, nom: "Propriétaire", email: "admin@app.com", motDePasse: "admin123" }
];

// Date relative à aujourd'hui au format YYYY-MM-DD (heure locale)
function jourRelatif(n) {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toLocaleDateString("sv-SE"); // YYYY-MM-DD en heure locale
}

// Données initiales réalistes (12 à 15 enregistrements par entité), datées relativement à aujourd'hui
// Note : Marque 12 (Volvo), Véhicule 12 (Renault Express) et Client 12 (Nadia Tazi) sont sans référence pour tester la suppression libre
const donneesInitiales = {
    marques: [
        { id: 1, nom: "Dacia", paysOrigine: "Roumanie", segment: "Économique", nombreModeles: 6, statut: "Active" },
        { id: 2, nom: "Renault", paysOrigine: "France", segment: "Économique", nombreModeles: 9, statut: "Active" },
        { id: 3, nom: "Peugeot", paysOrigine: "France", segment: "Standard", nombreModeles: 8, statut: "Active" },
        { id: 4, nom: "Volkswagen", paysOrigine: "Allemagne", segment: "Standard", nombreModeles: 10, statut: "Active" },
        { id: 5, nom: "Hyundai", paysOrigine: "Corée du Sud", segment: "Standard", nombreModeles: 7, statut: "Active" },
        { id: 6, nom: "Toyota", paysOrigine: "Japon", segment: "Standard", nombreModeles: 11, statut: "Active" },
        { id: 7, nom: "Mercedes-Benz", paysOrigine: "Allemagne", segment: "Premium", nombreModeles: 12, statut: "Active" },
        { id: 8, nom: "BMW", paysOrigine: "Allemagne", segment: "Premium", nombreModeles: 10, statut: "Active" },
        { id: 9, nom: "Audi", paysOrigine: "Allemagne", segment: "Premium", nombreModeles: 9, statut: "Active" },
        { id: 10, nom: "Citroën", paysOrigine: "France", segment: "Économique", nombreModeles: 6, statut: "Active" },
        { id: 11, nom: "Kia", paysOrigine: "Corée du Sud", segment: "Standard", nombreModeles: 7, statut: "Active" },
        { id: 12, nom: "Volvo", paysOrigine: "Suède", segment: "Premium", nombreModeles: 5, statut: "Inactive" }
    ],

    vehicules: [
        { id: 1, immatriculation: "124-A-45", marqueId: 1, modele: "Dacia Logan", categorie: "Citadine", annee: 2023, carburant: "Diesel", kilometrage: 24500, prixJour: 280, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fd4%2FDacia_Logan_2023_Front_2_%2528cropped%2529.jpg%2F960px-Dacia_Logan_2023_Front_2_%2528cropped%2529.jpg&w=800&q=80&output=jpg" },
        { id: 2, immatriculation: "382-B-12", marqueId: 2, modele: "Renault Clio 5", categorie: "Citadine", annee: 2024, carburant: "Essence", kilometrage: 15200, prixJour: 320, statut: "Loué", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F3%2F3b%2FRenault_Clio_%2528V%252C_Facelift%2529_%25E2%2580%2593_f_02092025.jpg%2F960px-Renault_Clio_%2528V%252C_Facelift%2529_%25E2%2580%2593_f_02092025.jpg&w=800&q=80&output=jpg" },
        { id: 3, immatriculation: "519-C-08", marqueId: 3, modele: "Peugeot 208", categorie: "Citadine", annee: 2023, carburant: "Essence", kilometrage: 31000, prixJour: 310, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fc%2Fc6%2FPeugeot_208_PureTech_130_EAT8_Allure_GT-Line_%2528II%2529_%25E2%2580%2593_f_17102021.jpg%2F960px-Peugeot_208_PureTech_130_EAT8_Allure_GT-Line_%2528II%2529_%25E2%2580%2593_f_17102021.jpg&w=800&q=80&output=jpg" },
        { id: 4, immatriculation: "741-D-22", marqueId: 1, modele: "Dacia Duster", categorie: "SUV", annee: 2024, carburant: "Diesel", kilometrage: 18400, prixJour: 450, statut: "Loué", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fa%2Fab%2FDacia_Duster_TCe_130_Extreme_%2528III%2529_%25E2%2580%2593_f_13102024.jpg%2F960px-Dacia_Duster_TCe_130_Extreme_%2528III%2529_%25E2%2580%2593_f_13102024.jpg&w=800&q=80&output=jpg" },
        { id: 5, immatriculation: "605-E-33", marqueId: 5, modele: "Hyundai Tucson", categorie: "SUV", annee: 2024, carburant: "Hybride", kilometrage: 12900, prixJour: 620, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F6%2F61%2FHyundai_Tucson_1.6_T-GDI_PHEV_Prime_%2528IV%2529_%25E2%2580%2593_f_05072025.jpg%2F960px-Hyundai_Tucson_1.6_T-GDI_PHEV_Prime_%2528IV%2529_%25E2%2580%2593_f_05072025.jpg&w=800&q=80&output=jpg" },
        { id: 6, immatriculation: "890-F-14", marqueId: 4, modele: "Volkswagen Tiguan", categorie: "SUV", annee: 2023, carburant: "Diesel", kilometrage: 38700, prixJour: 680, statut: "Maintenance", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fe%2Fef%2FVolkswagen_Tiguan_III_IMG_8823_%2528cropped%2529.jpg%2F960px-Volkswagen_Tiguan_III_IMG_8823_%2528cropped%2529.jpg&w=800&q=80&output=jpg" },
        { id: 7, immatriculation: "213-G-56", marqueId: 6, modele: "Toyota Corolla", categorie: "Berline", annee: 2024, carburant: "Hybride", kilometrage: 11200, prixJour: 480, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Ff%2Ffe%2FToyota_Corolla_Hybrid_%2528E210%2529_IMG_4338.jpg%2F960px-Toyota_Corolla_Hybrid_%2528E210%2529_IMG_4338.jpg&w=800&q=80&output=jpg" },
        { id: 8, immatriculation: "437-H-78", marqueId: 7, modele: "Mercedes Classe C", categorie: "Berline", annee: 2023, carburant: "Diesel", kilometrage: 29400, prixJour: 950, statut: "Loué", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fb%2Fbe%2FMercedes-Benz_W206_IMG_6380.jpg%2F960px-Mercedes-Benz_W206_IMG_6380.jpg&w=800&q=80&output=jpg" },
        { id: 9, immatriculation: "952-J-19", marqueId: 8, modele: "BMW Série 3", categorie: "Berline", annee: 2024, carburant: "Essence", kilometrage: 14100, prixJour: 980, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F9%2F91%2FBMW_G20_%25282022%2529_IMG_7316_%25282%2529.jpg%2F960px-BMW_G20_%25282022%2529_IMG_7316_%25282%2529.jpg&w=800&q=80&output=jpg" },
        { id: 10, immatriculation: "168-K-40", marqueId: 10, modele: "Citroën Berlingo", categorie: "Utilitaire", annee: 2022, carburant: "Diesel", kilometrage: 54300, prixJour: 360, statut: "Maintenance", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F2%2F2a%2FCitro%25C3%25ABn_Berlingo_XL_BlueHDi_130_EAT8_Shine_XTR_%2528III%2529_%25E2%2580%2593_f_02012021.jpg%2F960px-Citro%25C3%25ABn_Berlingo_XL_BlueHDi_130_EAT8_Shine_XTR_%2528III%2529_%25E2%2580%2593_f_02012021.jpg&w=800&q=80&output=jpg" },
        { id: 11, immatriculation: "304-L-61", marqueId: 11, modele: "Kia EV6", categorie: "SUV", annee: 2025, carburant: "Électrique", kilometrage: 6200, prixJour: 750, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fd%2Fd9%2F2021_Kia_EV6_GT-Line_S.jpg%2F960px-2021_Kia_EV6_GT-Line_S.jpg&w=800&q=80&output=jpg" },
        { id: 12, immatriculation: "777-M-90", marqueId: 2, modele: "Renault Express", categorie: "Utilitaire", annee: 2023, carburant: "Diesel", kilometrage: 27800, prixJour: 340, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2Fb%2Fb3%2FRenault_Kangoo_III_Express_IMG_4219.jpg%2F960px-Renault_Kangoo_III_Express_IMG_4219.jpg&w=800&q=80&output=jpg" },
        { id: 13, immatriculation: "551-N-04", marqueId: 9, modele: "Audi A4", categorie: "Berline", annee: 2023, carburant: "Diesel", kilometrage: 33600, prixJour: 890, statut: "Disponible", photo: "https://wsrv.nl/?url=thumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F3%2F35%2FAudi_A4_B9_sedans_%2528FL%2529_1X7A2441.jpg%2F960px-Audi_A4_B9_sedans_%2528FL%2529_1X7A2441.jpg&w=800&q=80&output=jpg" }
    ],

    clients: [
        { id: 1, nomComplet: "Youssef El Amrani", email: "youssef.amrani@mail.ma", telephone: "0661234567", ville: "Casablanca", typeClient: "Particulier", permisNumero: "MA-884210", dateInscription: jourRelatif(-390) },
        { id: 2, nomComplet: "Salma Bennani", email: "salma.bennani@mail.ma", telephone: "0662345678", ville: "Rabat", typeClient: "Particulier", permisNumero: "MA-771902", dateInscription: jourRelatif(-360) },
        { id: 3, nomComplet: "Atlas Logistique SARL", email: "contact@atlaslog.ma", telephone: "0522456789", ville: "Casablanca", typeClient: "Entreprise", permisNumero: "ENT-40219", dateInscription: jourRelatif(-330) },
        { id: 4, nomComplet: "Karim Idrissi", email: "karim.idrissi@mail.ma", telephone: "0670112233", ville: "Marrakech", typeClient: "Particulier", permisNumero: "MA-654321", dateInscription: jourRelatif(-290) },
        { id: 5, nomComplet: "Hajar Chraibi", email: "hajar.chraibi@mail.ma", telephone: "0663987654", ville: "Fès", typeClient: "Particulier", permisNumero: "MA-512098", dateInscription: jourRelatif(-250) },
        { id: 6, nomComplet: "MarocTech Solutions", email: "flotte@maroctech.ma", telephone: "0537889900", ville: "Rabat", typeClient: "Entreprise", permisNumero: "ENT-55102", dateInscription: jourRelatif(-210) },
        { id: 7, nomComplet: "Omar Fassi Fihri", email: "omar.fassi@mail.ma", telephone: "0664556677", ville: "Tanger", typeClient: "Particulier", permisNumero: "MA-993012", dateInscription: jourRelatif(-170) },
        { id: 8, nomComplet: "Imane Alaoui", email: "imane.alaoui@mail.ma", telephone: "0668776655", ville: "Agadir", typeClient: "Particulier", permisNumero: "MA-334455", dateInscription: jourRelatif(-130) },
        { id: 9, nomComplet: "Souss Transport SA", email: "direction@sousstrans.ma", telephone: "0528112244", ville: "Agadir", typeClient: "Entreprise", permisNumero: "ENT-77821", dateInscription: jourRelatif(-95) },
        { id: 10, nomComplet: "Mehdi Berrada", email: "mehdi.berrada@mail.ma", telephone: "0665443322", ville: "Casablanca", typeClient: "Particulier", permisNumero: "MA-201934", dateInscription: jourRelatif(-60) },
        { id: 11, nomComplet: "Zineb Ouazzani", email: "zineb.ouazzani@mail.ma", telephone: "0671889911", ville: "Tanger", typeClient: "Particulier", permisNumero: "MA-667788", dateInscription: jourRelatif(-25) },
        { id: 12, nomComplet: "Nadia Tazi", email: "nadia.tazi@mail.ma", telephone: "0669001122", ville: "Fès", typeClient: "Particulier", permisNumero: "MA-119922", dateInscription: jourRelatif(-10) }
    ],

    reservations: [
        { id: 1, vehiculeId: 2, clientId: 1, dateDebut: jourRelatif(0), dateFin: jourRelatif(0), nbJours: 1, montantTotal: 320, statut: "En cours", categorie: "Citadine" },
        { id: 2, vehiculeId: 4, clientId: 2, dateDebut: jourRelatif(-3), dateFin: jourRelatif(4), nbJours: 7, montantTotal: 3150, statut: "En cours", categorie: "SUV" },
        { id: 3, vehiculeId: 8, clientId: 3, dateDebut: jourRelatif(-2), dateFin: jourRelatif(4), nbJours: 6, montantTotal: 5700, statut: "En cours", categorie: "Berline" },
        { id: 4, vehiculeId: 1, clientId: 4, dateDebut: jourRelatif(-6), dateFin: jourRelatif(-1), nbJours: 5, montantTotal: 1400, statut: "Terminée", categorie: "Citadine" },
        { id: 5, vehiculeId: 5, clientId: 5, dateDebut: jourRelatif(-15), dateFin: jourRelatif(-9), nbJours: 6, montantTotal: 3720, statut: "Terminée", categorie: "SUV" },
        { id: 6, vehiculeId: 7, clientId: 6, dateDebut: jourRelatif(-25), dateFin: jourRelatif(-18), nbJours: 7, montantTotal: 3360, statut: "Terminée", categorie: "Berline" },
        { id: 7, vehiculeId: 3, clientId: 7, dateDebut: jourRelatif(-50), dateFin: jourRelatif(-45), nbJours: 5, montantTotal: 1550, statut: "Terminée", categorie: "Citadine" },
        { id: 8, vehiculeId: 9, clientId: 8, dateDebut: jourRelatif(-80), dateFin: jourRelatif(-75), nbJours: 5, montantTotal: 4900, statut: "Terminée", categorie: "Berline" },
        { id: 9, vehiculeId: 10, clientId: 9, dateDebut: jourRelatif(-140), dateFin: jourRelatif(-133), nbJours: 7, montantTotal: 2520, statut: "Terminée", categorie: "Utilitaire" },
        { id: 10, vehiculeId: 11, clientId: 10, dateDebut: jourRelatif(-180), dateFin: jourRelatif(-177), nbJours: 3, montantTotal: 2250, statut: "Annulée", categorie: "SUV" },
        { id: 11, vehiculeId: 13, clientId: 11, dateDebut: jourRelatif(-230), dateFin: jourRelatif(-226), nbJours: 4, montantTotal: 3560, statut: "Terminée", categorie: "Berline" },
        { id: 12, vehiculeId: 1, clientId: 6, dateDebut: jourRelatif(-280), dateFin: jourRelatif(-270), nbJours: 10, montantTotal: 2800, statut: "Terminée", categorie: "Citadine" }
    ],

    maintenances: [
        { id: 1, vehiculeId: 6, typeIntervention: "Réparation", dateIntervention: jourRelatif(-1), cout: 4200, garage: "Garage Central Casa", statut: "En cours" },
        { id: 2, vehiculeId: 10, typeIntervention: "Freins", dateIntervention: jourRelatif(0), cout: 1850, garage: "AutoPro Rabat", statut: "En cours" },
        { id: 3, vehiculeId: 1, typeIntervention: "Vidange", dateIntervention: jourRelatif(-5), cout: 650, garage: "Speedy Casa", statut: "Terminée" },
        { id: 4, vehiculeId: 2, typeIntervention: "Pneus", dateIntervention: jourRelatif(-12), cout: 2400, garage: "Pneumatique Atlas", statut: "Terminée" },
        { id: 5, vehiculeId: 3, typeIntervention: "Contrôle", dateIntervention: jourRelatif(-20), cout: 450, garage: "Centre Visite Teknik", statut: "Terminée" },
        { id: 6, vehiculeId: 4, typeIntervention: "Vidange", dateIntervention: jourRelatif(-45), cout: 780, garage: "AutoPro Rabat", statut: "Terminée" },
        { id: 7, vehiculeId: 5, typeIntervention: "Contrôle", dateIntervention: jourRelatif(5), cout: 500, garage: "Hybride Service", statut: "Planifiée" },
        { id: 8, vehiculeId: 7, typeIntervention: "Vidange", dateIntervention: jourRelatif(-70), cout: 700, garage: "Toyota Atelier", statut: "Terminée" },
        { id: 9, vehiculeId: 8, typeIntervention: "Pneus", dateIntervention: jourRelatif(-120), cout: 4800, garage: "Étoile Service", statut: "Terminée" },
        { id: 10, vehiculeId: 9, typeIntervention: "Freins", dateIntervention: jourRelatif(-160), cout: 3100, garage: "Bavaria Motors", statut: "Terminée" },
        { id: 11, vehiculeId: 11, typeIntervention: "Contrôle", dateIntervention: jourRelatif(10), cout: 600, garage: "EV Lab Maroc", statut: "Planifiée" },
        { id: 12, vehiculeId: 13, typeIntervention: "Réparation", dateIntervention: jourRelatif(-220), cout: 2900, garage: "Garage Central Casa", statut: "Terminée" }
    ]
};

// Instance globale unique du gestionnaire de parc
const gestionnaireParc = new GestionnaireParc();

// Fonction utilitaire globale pour initialiser ou lire toutes les données
function chargerOuInitialiser() {
    const parc = {
        vehicules: gestionnaireParc.charger("vehicules"),
        marques: gestionnaireParc.charger("marques"),
        clients: gestionnaireParc.charger("clients"),
        reservations: gestionnaireParc.charger("reservations"),
        maintenances: gestionnaireParc.charger("maintenances")
    };
    console.log("Données du parc chargées :", parc.vehicules.length + " véhicules, " + parc.clients.length + " clients");
    return parc;
}
