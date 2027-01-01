// ============================================================
// utils.js : fonctions utiles pour tout le projet
// dépend de donnees.js
// ============================================================

// Attendre la fin de la frappe avant d'exécuter une fonction (debounce)
function debounce(action, delai) {
    let minuteur;
    return function(evenement) {
        clearTimeout(minuteur);
        minuteur = setTimeout(function() {
            action(evenement);
        }, delai);
    };
}

// Trouver le nom d'un élément lié (ex : la marque d'un véhicule)
function trouverNomLie(tableau, id, champ, libelleSecours) {
    if (!Array.isArray(tableau)) {
        return libelleSecours;
    }
    const element = tableau.find(function(item) {
        return item.id === Number(id);
    });
    if (element && element[champ] !== undefined && element[champ] !== null) {
        return element[champ];
    }
    return libelleSecours;
}

// Compter les références avant de supprimer (0 veut dire qu'on peut supprimer)
function estReferencePar(entite, id) {
    const parc = chargerOuInitialiser();
    const identifiant = Number(id);
    let total = 0;

    if (entite === "marques") {
        total = parc.vehicules.filter(function(v) {
            return Number(v.marqueId) === identifiant;
        }).length;
    }
    if (entite === "vehicules") {
        const reservations = parc.reservations.filter(function(r) {
            return Number(r.vehiculeId) === identifiant;
        });
        const maintenances = parc.maintenances.filter(function(m) {
            return Number(m.vehiculeId) === identifiant;
        });
        total = reservations.length + maintenances.length;
    }
    if (entite === "clients") {
        total = parc.reservations.filter(function(r) {
            return Number(r.clientId) === identifiant;
        }).length;
    }

    console.log("Références trouvées :", total);
    return total;
}

// Nouvel id = plus grand id + 1
function genererNouvelId(tableau) {
    const maximum = tableau.reduce(function(max, item) {
        return Math.max(max, Number(item.id));
    }, 0);
    return maximum + 1;
}

// Télécharger un fichier CSV
function exporterCSV(nomFichier, entetes, lignes) {
    const toutesLignes = [entetes].concat(lignes);
    const contenu = toutesLignes.map(function(ligne) {
        return ligne.map(function(valeur) {
            let texte = String(valeur);
            // préfixe les valeurs commençant par =, +, - ou @ pour éviter les formules Excel
            if (["=", "+", "-", "@"].includes(texte.charAt(0))) {
                texte = "'" + texte;
            }
            // on met chaque valeur entre guillemets et on double les guillemets
            return "\"" + texte.replaceAll("\"", "\"\"") + "\"";
        }).join(";");
    }).join("\n");

    // \uFEFF permet à Excel d'afficher correctement les accents et l'arabe
    const fichier = new Blob(["\uFEFF" + contenu], { type: "text/csv;charset=utf-8" });
    const lien = document.createElement("a");
    lien.href = URL.createObjectURL(fichier);
    lien.download = nomFichier + ".csv";
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);
    URL.revokeObjectURL(lien.href);
    console.log("Export CSV :", lignes.length + " ligne(s)");
}

// Exporter la fiche en PDF (en français)
function exporterPDF(titre, champs, nomFichier) {
    if (typeof window.jspdf === "undefined" || typeof window.jspdf.jsPDF === "undefined") {
        console.log("Export PDF :", "jsPDF indisponible");
        return;
    }

    const documentPdf = new window.jspdf.jsPDF();
    const hauteurPage = documentPdf.internal.pageSize.getHeight();
    documentPdf.setFontSize(18);
    documentPdf.text("ParcAuto - " + titre, 20, 20);
    documentPdf.setFontSize(12);

    let positionY = 35;
    champs.forEach(function(champ) {
        // nouvelle page si on arrive en bas
        if (positionY > hauteurPage - 20) {
            documentPdf.addPage();
            positionY = 20;
        }
        documentPdf.text(champ.libelle + " : " + champ.valeur, 20, positionY);
        positionY = positionY + 9;
    });

    documentPdf.save(nomFichier + ".pdf");
    console.log("Export PDF :", nomFichier);
}
