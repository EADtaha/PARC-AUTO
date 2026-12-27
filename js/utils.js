// ============================================================
// js/utils.js — Fonctions utilitaires
// Dépend de : donnees.js (chargerOuInitialiser)
// ============================================================

// EX1 : Debounce — exécuter l'action seulement quand la saisie s'arrête
function debounce(action, delai) {
    let minuteur;
    return function(evenement) {
        clearTimeout(minuteur);
        minuteur = setTimeout(function() {
            action(evenement);
        }, delai);
    };
}

// EX2 : Retrouver le nom d'un élément lié (ex. la marque d'un véhicule)
function trouverNomLie(tableau, id, champ, libelleSecours) {
    const element = tableau.find(function(item) {
        return item.id === Number(id);
    });
    if (element) {
        return element[champ];
    }
    return libelleSecours;
}

// EX3 : Compter les références avant une suppression (0 = suppression autorisée)
function estReferencePar(entite, id) {
    const parc = chargerOuInitialiser();
    const identifiant = Number(id);
    let total = 0;

    if (entite === "marques") {
        total = parc.vehicules.filter(function(v) { return v.marqueId === identifiant; }).length;
    }
    if (entite === "vehicules") {
        const reservations = parc.reservations.filter(function(r) { return r.vehiculeId === identifiant; });
        const maintenances = parc.maintenances.filter(function(m) { return m.vehiculeId === identifiant; });
        total = reservations.length + maintenances.length;
    }
    if (entite === "clients") {
        total = parc.reservations.filter(function(r) { return r.clientId === identifiant; }).length;
    }

    console.log("Références trouvées :", total);
    return total;
}

// EX4 : Nouvel identifiant = plus grand identifiant + 1
function genererNouvelId(tableau) {
    const maximum = tableau.reduce(function(max, item) {
        return Math.max(max, item.id);
    }, 0);
    return maximum + 1;
}

// EX5 : Télécharger un fichier CSV
function exporterCSV(nomFichier, entetes, lignes) {
    const toutesLignes = [entetes].concat(lignes);
    const contenu = toutesLignes.map(function(ligne) {
        return ligne.map(function(valeur) {
            // Entre guillemets ; un guillemet interne est doublé
            return '"' + String(valeur).replaceAll('"', '""') + '"';
        }).join(";");
    }).join("\n");

    // "\uFEFF" permet à Excel de lire les accents et l'arabe
    const fichier = new Blob(["\uFEFF" + contenu], { type: "text/csv;charset=utf-8" });
    const lien = document.createElement("a");
    lien.href = URL.createObjectURL(fichier);
    lien.download = nomFichier + ".csv";
    lien.click();
    URL.revokeObjectURL(lien.href);
    console.log("Export CSV :", lignes.length + " ligne(s)");
}

// EX6 : Exporter la fiche détaillée en PDF (textes en français)
function exporterPDF(titre, champs, nomFichier) {
    const documentPdf = new window.jspdf.jsPDF();
    documentPdf.setFontSize(18);
    documentPdf.text("ParcAuto - " + titre, 20, 20);
    documentPdf.setFontSize(12);

    let positionY = 35;
    champs.forEach(function(champ) {
        documentPdf.text(champ.libelle + " : " + champ.valeur, 20, positionY);
        positionY = positionY + 9;
    });

    documentPdf.save(nomFichier + ".pdf");
    console.log("Export PDF :", nomFichier);
}
