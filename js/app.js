// ============================================================
// app.js : navigation entre les vues, menu mobile et réinitialisation
// ============================================================

let vueCourante = "dashboard";

// Montrer une seule section
function montrerSection(idSection) {
    const sections = document.querySelectorAll(".vue");
    for (let i = 0; i < sections.length; i++) {
        const active = sections[i].id === idSection;
        sections[i].classList.toggle("active", active);
    }
}

// Afficher la page demandée (dashboard ou liste)
function afficherVue(nom) {
    vueCourante = nom;
    const idSection = "vue" + nom.charAt(0).toUpperCase() + nom.slice(1);
    montrerSection(idSection);

    const liens = document.querySelectorAll(".sidebar-lien");
    for (let i = 0; i < liens.length; i++) {
        if (liens[i].dataset.vue === nom) {
            liens[i].setAttribute("aria-current", "page");
        } else {
            liens[i].removeAttribute("aria-current");
        }
    }

    if (nom === "dashboard") {
        afficherDashboard();
    } else {
        afficherListe(nom);
    }
    console.log("Vue affichée :", nom);
}

// Menu mobile (bouton burger, overlay, touche Échap)
const menuLateral = document.getElementById("sidebar");
const fondMenu = document.getElementById("sidebarOverlay");

function fermerMenu() {
    if (menuLateral) {
        menuLateral.classList.remove("ouverte");
    }
    if (fondMenu) {
        fondMenu.classList.remove("visible");
    }
}

if (document.getElementById("btnBurger")) {
    document.getElementById("btnBurger").addEventListener("click", function() {
        if (menuLateral) {
            menuLateral.classList.toggle("ouverte");
        }
        if (fondMenu) {
            fondMenu.classList.toggle("visible");
        }
    });
}
if (fondMenu) {
    fondMenu.addEventListener("click", fermerMenu);
}
document.addEventListener("keydown", function(evenement) {
    if (evenement.key === "Escape") {
        fermerMenu();
    }
});

// Clic sur les liens du menu
document.querySelectorAll(".sidebar-lien").forEach(function(lien) {
    lien.addEventListener("click", function() {
        afficherVue(lien.dataset.vue);
        fermerMenu();
    });
});

// Réinitialiser les données
if (document.getElementById("btnReinitialiser")) {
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
                console.log("Réinitialisation :", "données d'origine restaurées");
            }
        });
    });
}

// Réafficher la page quand la langue change
document.addEventListener("langueChangee", function() {
    afficherVue(vueCourante);
});

// Afficher le dashboard au démarrage
afficherVue("dashboard");
