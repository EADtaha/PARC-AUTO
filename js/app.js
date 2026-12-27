// ============================================================
// js/app.js — Navigation, menu mobile et réinitialisation
// Ordre : CDN, donnees, i18n, utils, auth, crud, dashboard, app
// ============================================================

let vueCourante = "dashboard";

// EX1 : Montrer une seule section
function montrerSection(idSection) {
    document.querySelectorAll(".vue").forEach(function(section) {
        section.classList.toggle("active", section.id === idSection);
    });
}

// EX2 : Naviguer vers le dashboard ou une liste
function afficherVue(nom) {
    vueCourante = nom;
    montrerSection("vue" + nom.charAt(0).toUpperCase() + nom.slice(1));
    document.querySelectorAll(".sidebar-lien").forEach(function(lien) {
        if (lien.dataset.vue === nom) {
            lien.setAttribute("aria-current", "page");
        } else {
            lien.removeAttribute("aria-current");
        }
    });
    if (nom === "dashboard") {
        afficherDashboard();
    } else {
        afficherListe(nom);
    }
    console.log("Vue affichée :", nom);
}

// EX3 : Menu mobile
const menuLateral = document.getElementById("sidebar");
const fondMenu = document.getElementById("sidebarOverlay");

function fermerMenu() {
    menuLateral.classList.remove("ouverte");
    fondMenu.classList.remove("visible");
}

document.getElementById("btnBurger").addEventListener("click", function() {
    menuLateral.classList.toggle("ouverte");
    fondMenu.classList.toggle("visible");
});
fondMenu.addEventListener("click", fermerMenu);

document.querySelectorAll(".sidebar-lien").forEach(function(lien) {
    lien.addEventListener("click", function() {
        afficherVue(lien.dataset.vue);
        fermerMenu();
    });
});

// EX4 : Réinitialiser les données
document.getElementById("btnReinitialiser").addEventListener("click", function() {
    Swal.fire({
        icon: "warning",
        title: traduire("crud.reinitialiser.titre"),
        text: traduire("crud.reinitialiser.texte"),
        showCancelButton: true,
        confirmButtonText: traduire("crud.reinitialiser.bouton"),
        cancelButtonText: traduire("crud.annuler")
    }).then(function(reponse) {
        if (reponse.isConfirmed) {
            gestionnaireParc.reinitialiserTout();
            afficherVue(vueCourante);
            Swal.fire({ icon: "success", text: traduire("crud.succes.reinitialisation") });
        }
    });
});

// EX5 : Réafficher la vue quand la langue change
document.addEventListener("langueChangee", function() {
    afficherVue(vueCourante);
});

afficherVue("dashboard");
