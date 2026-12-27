// ============================================================
// js/auth.js — Authentification du propriétaire, session,
// thème sombre et déconnexion
// Dépend de : donnees.js (utilisateurs) et i18n.js (traduire)
// ============================================================

const CLE_SESSION = "session";
const CLE_THEME = "theme";

// EX1 : Vérifier les identifiants avec utilisateurs.find(...)
// La plateforme ne possède qu'un seul compte : le propriétaire de l'agence.
function verifierConnexion(email, motDePasse) {
    const emailNettoye = String(email).trim().toLowerCase();
    const utilisateurTrouve = utilisateurs.find(function(utilisateur) {
        const emailCompte = utilisateur.email.toLowerCase();
        return emailCompte === emailNettoye && utilisateur.motDePasse === motDePasse;
    });

    if (utilisateurTrouve) {
        console.log("Vérification connexion :", emailNettoye, "-> OK");
        return utilisateurTrouve;
    }

    console.log("Vérification connexion :", emailNettoye, "-> échec");
    return null;
}

// EX2 : Enregistrer la session dans localStorage (sans le mot de passe)
function enregistrerSession(utilisateur) {
    const session = {
        id: utilisateur.id,
        nom: utilisateur.nom,
        email: utilisateur.email
    };
    localStorage.setItem(CLE_SESSION, JSON.stringify(session));
    console.log("Session enregistrée :", session.email, "| Propriétaire :", session.nom);
    return session;
}

// Lire la session courante (null si absente ou invalide)
function obtenirSession() {
    const valeurBrute = localStorage.getItem(CLE_SESSION);
    if (valeurBrute === null) {
        return null;
    }

    try {
        const session = JSON.parse(valeurBrute);
        if (session && typeof session === "object" && typeof session.email === "string" && session.email !== "") {
            return session;
        }
    } catch (erreur) {
        console.log("Session illisible :", erreur.message);
    }

    // Session corrompue : on la nettoie pour ne pas bloquer l'utilisateur
    localStorage.removeItem(CLE_SESSION);
    console.log("Session invalide supprimée");
    return null;
}

function estConnecte() {
    const session = obtenirSession();
    return session !== null;
}

// Le propriétaire possède tous les droits (utilisé par crud.js et app.js)
function estAdmin() {
    return estConnecte();
}

// EX3 : Déconnexion = supprimer la session puis retour au login
function deconnecter() {
    localStorage.removeItem(CLE_SESSION);
    console.log("Déconnexion :", "session supprimée");
    window.location.replace("index.html");
}

// EX4 : Page de connexion (index.html)
function emailValide(email) {
    const motif = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return motif.test(email);
}

function afficherErreurConnexion(message, champsInvalides) {
    const zoneErreur = document.getElementById("erreurConnexion");
    if (!zoneErreur) {
        return;
    }
    zoneErreur.textContent = message;
    zoneErreur.classList.add("visible");

    if (champsInvalides) {
        for (let i = 0; i < champsInvalides.length; i++) {
            champsInvalides[i].classList.add("invalide");
        }
    }
}

function effacerErreurConnexion() {
    const zoneErreur = document.getElementById("erreurConnexion");
    const champEmail = document.getElementById("champEmail");
    const champMotDePasse = document.getElementById("champMotDePasse");

    if (zoneErreur) {
        zoneErreur.textContent = "";
        zoneErreur.classList.remove("visible");
    }
    if (champEmail) {
        champEmail.classList.remove("invalide");
    }
    if (champMotDePasse) {
        champMotDePasse.classList.remove("invalide");
    }
}

function brancherFormulaireLogin() {
    const formulaire = document.getElementById("formulaireLogin");
    if (!formulaire) {
        return;
    }

    const champEmail = document.getElementById("champEmail");
    const champMotDePasse = document.getElementById("champMotDePasse");
    const btnVoirMdp = document.getElementById("btnVoirMdp");
    const btnDemoProprietaire = document.getElementById("btnDemoProprietaire");

    if (!champEmail || !champMotDePasse) {
        return;
    }

    // 1. Soumission du formulaire : validation puis vérification des identifiants
    formulaire.addEventListener("submit", function(evenement) {
        evenement.preventDefault();
        effacerErreurConnexion();

        const email = champEmail.value.trim();
        const motDePasse = champMotDePasse.value;

        // Champs vides
        const champsVides = [];
        if (email === "") {
            champsVides.push(champEmail);
        }
        if (motDePasse === "") {
            champsVides.push(champMotDePasse);
        }
        if (champsVides.length > 0) {
            afficherErreurConnexion(traduire("login.erreurChamps"), champsVides);
            return;
        }

        // Format de l'e-mail
        if (!emailValide(email)) {
            afficherErreurConnexion(traduire("login.erreurEmail"), [champEmail]);
            return;
        }

        // Identifiants du propriétaire
        const utilisateur = verifierConnexion(email, motDePasse);
        if (utilisateur === null) {
            afficherErreurConnexion(traduire("login.erreurIdentifiants"), [champEmail, champMotDePasse]);
            champMotDePasse.value = "";
            champMotDePasse.focus();
            return;
        }

        enregistrerSession(utilisateur);
        window.location.href = "app.html";
    });

    // 2. Effacer l'erreur dès que l'utilisateur corrige sa saisie
    champEmail.addEventListener("input", effacerErreurConnexion);
    champMotDePasse.addEventListener("input", effacerErreurConnexion);

    // 3. Bouton afficher / masquer le mot de passe
    if (btnVoirMdp) {
        btnVoirMdp.addEventListener("click", function() {
            if (champMotDePasse.type === "password") {
                champMotDePasse.type = "text";
                btnVoirMdp.setAttribute("aria-label", traduire("login.masquerMdp"));
                btnVoirMdp.setAttribute("title", traduire("login.masquerMdp"));
            } else {
                champMotDePasse.type = "password";
                btnVoirMdp.setAttribute("aria-label", traduire("login.afficherMdp"));
                btnVoirMdp.setAttribute("title", traduire("login.afficherMdp"));
            }
        });

        // Mettre à jour le libellé du bouton quand la langue change
        document.addEventListener("langueChangee", function() {
            let cle = "login.afficherMdp";
            if (champMotDePasse.type === "text") {
                cle = "login.masquerMdp";
            }
            btnVoirMdp.setAttribute("aria-label", traduire(cle));
            btnVoirMdp.setAttribute("title", traduire(cle));
        });
    }

    // 4. Compte de démonstration : remplir les champs depuis utilisateurs
    function remplirCompteDemo() {
        const compte = utilisateurs[0];
        if (!compte) {
            return;
        }
        champEmail.value = compte.email;
        champMotDePasse.value = compte.motDePasse;
        effacerErreurConnexion();
        console.log("Compte de démonstration rempli :", compte.email);
    }

    if (btnDemoProprietaire) {
        btnDemoProprietaire.addEventListener("click", remplirCompteDemo);
    }

    console.log("Formulaire de connexion prêt");
}

// EX5 : Mode sombre partagé par index.html et app.html
function appliquerTheme(theme, sansTransition) {
    const estSombre = theme === "sombre";
    const racine = document.documentElement;

    // Au chargement, on désactive brièvement les transitions pour éviter
    // un flash clair -> sombre sur les champs et les cartes
    if (sansTransition) {
        racine.classList.add("sans-transition");
    }

    if (estSombre) {
        document.body.classList.add("sombre");
    } else {
        document.body.classList.remove("sombre");
    }

    const iconeLune = document.getElementById("iconeLune");
    const iconeSoleil = document.getElementById("iconeSoleil");
    if (iconeLune && iconeSoleil) {
        if (estSombre) {
            iconeLune.classList.add("cache");
            iconeSoleil.classList.remove("cache");
        } else {
            iconeLune.classList.remove("cache");
            iconeSoleil.classList.add("cache");
        }
    }

    const bouton = document.getElementById("btnModeSombre");
    if (bouton) {
        if (estSombre) {
            bouton.setAttribute("aria-pressed", "true");
        } else {
            bouton.setAttribute("aria-pressed", "false");
        }
    }

    if (sansTransition) {
        // Force le recalcul du style avant de réautoriser les transitions
        void racine.offsetHeight;
        racine.classList.remove("sans-transition");
    }
}

function initialiserTheme() {
    const bouton = document.getElementById("btnModeSombre");
    const themeStocke = localStorage.getItem(CLE_THEME);

    if (themeStocke === "sombre") {
        appliquerTheme("sombre", true);
    } else {
        appliquerTheme("clair", true);
    }

    if (!bouton) {
        return;
    }

    bouton.addEventListener("click", function() {
        let nouveauTheme = "sombre";
        if (document.body.classList.contains("sombre")) {
            nouveauTheme = "clair";
        }
        appliquerTheme(nouveauTheme);
        localStorage.setItem(CLE_THEME, nouveauTheme);
        console.log("Thème appliqué :", nouveauTheme);
    });
}

// EX6 : Protection de app.html et affichage du propriétaire connecté
function protegerApplication() {
    const session = obtenirSession();
    if (session === null) {
        console.log("Protection application :", "aucune session, redirection vers index.html");
        window.location.replace("index.html");
        return null;
    }
    console.log("Protection application :", "session valide pour", session.email);
    return session;
}

function afficherUtilisateurConnecte(session) {
    const nomUtilisateur = document.getElementById("nomUtilisateur");
    if (!session || !nomUtilisateur) {
        return;
    }
    nomUtilisateur.textContent = session.nom;
    console.log("Propriétaire affiché :", session.nom, "|", session.email);
}

function brancherDeconnexion() {
    const btnDeconnexion = document.getElementById("btnDeconnexion");
    if (!btnDeconnexion) {
        return;
    }
    btnDeconnexion.addEventListener("click", deconnecter);
    console.log("Bouton de déconnexion prêt");
}

// EX7 : Point d'entrée selon la page (login ou application)
function initialiserAuthentification() {
    // Le thème est appliqué sur les deux pages avant tout affichage
    initialiserTheme();

    const contenuPrincipal = document.getElementById("contenuPrincipal");

    if (contenuPrincipal) {
        // --- Page application (app.html) ---
        const session = protegerApplication();
        if (session === null) {
            return;
        }
        afficherUtilisateurConnecte(session);
        brancherDeconnexion();
        return;
    }

    // --- Page de connexion (index.html) ---
    const sessionExistante = obtenirSession();
    if (sessionExistante !== null) {
        console.log("Session déjà active :", sessionExistante.email, "-> redirection vers app.html");
        window.location.replace("app.html");
        return;
    }

    brancherFormulaireLogin();
}

initialiserAuthentification();
