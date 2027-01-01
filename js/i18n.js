// ============================================================
// js/i18n.js — Dictionnaires FR / AR / EN, application et RTL
// ============================================================

// Dictionnaires de traduction (mêmes clés dans les 3 langues)
const traductions = {
    fr: {
        // --- Navbar & rôles ---
        "navbar.langue": "Langue",
        "navbar.deconnexion": "Déconnexion",

        // --- Page de connexion ---
        "login.sousTitre": "Gestion de parc automobile",
        "login.email": "Adresse e-mail",
        "login.motDePasse": "Mot de passe",
        "login.btnConnexion": "Se connecter",
        "login.demo.titre": "Compte de démonstration :",
        "login.demo.proprietaire": "Propriétaire :",
        "login.demo.remplir": "Remplir",
        "login.erreurChamps": "Veuillez saisir votre e-mail et votre mot de passe.",
        "login.erreurEmail": "Adresse e-mail invalide.",
        "login.erreurIdentifiants": "E-mail ou mot de passe incorrect.",
        "login.succes": "Connexion réussie.",
        "login.afficherMdp": "Afficher le mot de passe",
        "login.masquerMdp": "Masquer le mot de passe",

        // --- Sidebar ---
        "sidebar.navigation": "Navigation",
        "sidebar.dashboard": "Tableau de bord",
        "sidebar.vehicules": "Véhicules",
        "sidebar.marques": "Marques",
        "sidebar.clients": "Clients",
        "sidebar.reservations": "Réservations",
        "sidebar.maintenances": "Maintenances",
        "sidebar.reinitialiser": "Réinitialiser les données",

        // --- Tableau de bord ---
        "dashboard.titre": "Tableau de bord",
        "dashboard.sousTitre": "Vue d'ensemble du parc automobile",
        "dashboard.periode": "Période :",
        "dashboard.categorie": "Catégorie :",
        "dashboard.tout": "Tout",
        "dashboard.jour": "Jour",
        "dashboard.semaine": "Semaine",
        "dashboard.mois": "Mois",
        "dashboard.annee": "Année",
        "dashboard.toutes": "Toutes",
        "dashboard.graphique.statuts": "Véhicules par statut",
        "dashboard.graphique.carburants": "Répartition par carburant",
        "dashboard.graphique.reservationsCategorie": "Réservations par catégorie",
        "dashboard.graphique.revenusmensuels": "Revenus mensuels (DH)",
        "dashboard.graphique.coutsMaintenance": "Coûts de maintenance",

        // --- KPI ---
        "kpi.totalVehicules": "Total véhicules",
        "kpi.vehiculesDisponibles": "Véhicules disponibles",
        "kpi.vehiculesMaintenance": "Véhicules en maintenance",
        "kpi.totalClients": "Total clients",
        "kpi.reservationsActives": "Réservations actives",
        "kpi.chiffreAffaires": "Chiffre d'affaires estimé (DH)",
        "kpi.resume.totalVehicules": "Tous statuts confondus",
        "kpi.resume.vehiculesDisponibles": "{pourcentage} % du parc",
        "kpi.resume.vehiculesMaintenance": "Interventions en cours",
        "kpi.resume.totalClients": "Clients enregistrés",
        "kpi.resume.reservationsActives": "En cours",
        "kpi.resume.chiffreAffaires": "Hors réservations annulées",

        // --- Mois (graphique ligne) ---
        "mois.janvier": "Janvier",
        "mois.fevrier": "Février",
        "mois.mars": "Mars",
        "mois.avril": "Avril",
        "mois.mai": "Mai",
        "mois.juin": "Juin",
        "mois.juillet": "Juillet",
        "mois.aout": "Août",
        "mois.septembre": "Septembre",
        "mois.octobre": "Octobre",
        "mois.novembre": "Novembre",
        "mois.decembre": "Décembre",

        // --- Titres des entités ---
        "vehicules.titre": "Véhicules",
        "marques.titre": "Marques",
        "clients.titre": "Clients",
        "reservations.titre": "Réservations",
        "maintenances.titre": "Maintenances",
        "entite.vehicule": "véhicule",
        "entite.marque": "marque",
        "entite.client": "client",
        "entite.reservation": "réservation",
        "entite.maintenance": "maintenance",

        // --- CRUD générique ---
        "crud.ajouter": "Ajouter",
        "crud.exporterCSV": "Exporter CSV",
        "crud.exporterPDF": "Exporter PDF",
        "crud.rechercher": "Rechercher...",
        "crud.tousStatuts": "Tous les statuts",
        "crud.toutesCategories": "Toutes catégories",
        "crud.tousSegments": "Tous segments",
        "crud.toutesVilles": "Toutes villes",
        "crud.tousTypes": "Tous types",
        "crud.parPage": "/ page",
        "crud.actions": "Actions",
        "crud.details": "Détails",
        "crud.modifier": "Modifier",
        "crud.supprimer": "Supprimer",
        "crud.annuler": "Annuler",
        "crud.enregistrer": "Enregistrer",
        "crud.retour": "Retour à la liste",
        "crud.confirmer": "Confirmer",
        "crud.compteur": "Affichage {debut}–{fin} sur {total}",
        "crud.precedent": "Précédent",
        "crud.suivant": "Suivant",
        "crud.aucunResultat": "Aucun résultat trouvé.",

        // --- Titres des formulaires ---
        "crud.ajout.vehicules": "Ajouter un véhicule",
        "crud.ajout.marques": "Ajouter une marque",
        "crud.ajout.clients": "Ajouter un client",
        "crud.ajout.reservations": "Ajouter une réservation",
        "crud.ajout.maintenances": "Ajouter une maintenance",
        "crud.modif.vehicules": "Modifier le véhicule",
        "crud.modif.marques": "Modifier la marque",
        "crud.modif.clients": "Modifier le client",
        "crud.modif.reservations": "Modifier la réservation",
        "crud.modif.maintenances": "Modifier la maintenance",

        // --- Titres des fiches Détails ---
        "details.titre.vehicules": "Détails du véhicule",
        "details.titre.marques": "Détails de la marque",
        "details.titre.clients": "Détails du client",
        "details.titre.reservations": "Détails de la réservation",
        "details.titre.maintenances": "Détails de la maintenance",

        // --- Validation des formulaires ---
        "crud.erreur.obligatoire": "Ce champ est obligatoire.",
        "crud.erreur.email": "Adresse e-mail invalide.",
        "crud.erreur.telephone": "Le téléphone doit contenir 10 chiffres commençant par 05, 06 ou 07.",
        "crud.erreur.plaque": "Format de plaque invalide (ex. 123-A-45).",
        "crud.erreur.nombrePositif": "La valeur doit être un nombre supérieur à 0.",
        "crud.erreur.annee": "L'année doit être comprise entre 1990 et l'année en cours.",
        "crud.erreur.dates": "La date de fin doit être postérieure ou égale à la date de début.",
        "crud.erreur.selection": "Veuillez sélectionner une option valide.",
        "crud.erreur.doublon": "Cette valeur existe déjà.",
        "crud.erreur.indisponible": "Ce véhicule n'est pas disponible.",

        // --- Messages SweetAlert2 ---
        "crud.succes.ajout": "Enregistrement ajouté avec succès.",
        "crud.succes.modification": "Enregistrement modifié avec succès.",
        "crud.succes.suppression": "Enregistrement supprimé avec succès.",
        "crud.succes.reinitialisation": "Données d'origine restaurées.",
        "crud.succes.pdf": "PDF généré avec succès.",
        "crud.confirmation.suppression.titre": "Confirmer la suppression",
        "crud.confirmation.suppression.texte": "Voulez-vous vraiment supprimer « {nom} » ? Cette action est irréversible.",
        "crud.confirmation.suppression.bouton": "Supprimer",
        "crud.suppressionBloquee.titre": "Suppression impossible",
        "crud.suppressionBloquee.marque": "Cette marque est liée à {n} véhicule(s).",
        "crud.suppressionBloquee.vehicule": "Ce véhicule est lié à {n} réservation(s) ou maintenance(s).",
        "crud.suppressionBloquee.client": "Ce client est lié à {n} réservation(s).",
        "crud.reinitialiser.titre": "Réinitialiser les données ?",
        "crud.reinitialiser.texte": "Toutes les données d'origine seront restaurées.",
        "crud.reinitialiser.bouton": "Réinitialiser",
        "crud.exportCSV.vide": "Aucune donnée à exporter.",
        "crud.choisir": "— Sélectionner —",
        "crud.erreur.url": "L'adresse de l'image doit commencer par http:// ou https://.",
        "fallback.marque": "Marque supprimée",
        "fallback.vehicule": "Véhicule supprimé",
        "fallback.client": "Client supprimé",
        "alt.photo.vehicule": "Photo du véhicule {modele}",
        "resume.vehicules": "{total} véhicules, {maintenance} en maintenance, {disponibles} disponibles. Revenu potentiel : {potentiel} DH/jour.",
        "resume.marques": "{total} marques, {actives} actives, {inactives} inactives.",
        "resume.clients": "{total} clients, {particuliers} particuliers, {entreprises} entreprises.",
        "resume.reservations": "{total} réservations, {enCours} en cours. Chiffre d'affaires : {montant} DH.",
        "resume.maintenances": "{total} maintenances, {enCours} en cours, {planifiees} planifiées. Coût total : {cout} DH.",
        "graphique.serie.revenus": "Revenus (DH)",
        "graphique.serie.couts": "Coûts (DH)",
        "graphique.serie.reservations": "Réservations",
        "graphique.serie.nombre": "Nombre",

        // --- Libellés des champs ---
        "champ.id": "ID",
        "champ.immatriculation": "Immatriculation",
        "champ.marque": "Marque",
        "champ.modele": "Modèle",
        "champ.categorie": "Catégorie",
        "champ.annee": "Année",
        "champ.carburant": "Carburant",
        "champ.kilometrage": "Kilométrage",
        "champ.prixJour": "Prix / jour (DH)",
        "champ.statut": "Statut",
        "champ.nom": "Nom",
        "champ.paysOrigine": "Pays d'origine",
        "champ.segment": "Segment",
        "champ.nombreModeles": "Nombre de modèles",
        "champ.nomComplet": "Nom complet",
        "champ.email": "E-mail",
        "champ.telephone": "Téléphone",
        "champ.ville": "Ville",
        "champ.typeClient": "Type de client",
        "champ.permisNumero": "N° de permis",
        "champ.dateInscription": "Date d'inscription",
        "champ.vehicule": "Véhicule",
        "champ.client": "Client",
        "champ.dateDebut": "Date de début",
        "champ.dateFin": "Date de fin",
        "champ.nbJours": "Nombre de jours",
        "champ.montantTotal": "Montant total (DH)",
        "champ.typeIntervention": "Type d'intervention",
        "champ.dateIntervention": "Date d'intervention",
        "champ.cout": "Coût (DH)",
        "champ.garage": "Garage",
        "champ.photo": "Photo (URL)",
        "champ.actions": "Actions"
    },

    ar: {
        // --- Navbar & rôles ---
        "navbar.langue": "اللغة",
        "navbar.deconnexion": "تسجيل الخروج",

        // --- Page de connexion ---
        "login.sousTitre": "إدارة أسطول السيارات",
        "login.email": "البريد الإلكتروني",
        "login.motDePasse": "كلمة المرور",
        "login.btnConnexion": "تسجيل الدخول",
        "login.demo.titre": "حساب تجريبي :",
        "login.demo.proprietaire": "المالك :",
        "login.demo.remplir": "ملء",
        "login.erreurChamps": "يرجى إدخال البريد الإلكتروني وكلمة المرور.",
        "login.erreurEmail": "البريد الإلكتروني غير صالح.",
        "login.erreurIdentifiants": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        "login.succes": "تم تسجيل الدخول بنجاح.",
        "login.afficherMdp": "إظهار كلمة المرور",
        "login.masquerMdp": "إخفاء كلمة المرور",

        // --- Sidebar ---
        "sidebar.navigation": "التنقل",
        "sidebar.dashboard": "لوحة القيادة",
        "sidebar.vehicules": "السيارات",
        "sidebar.marques": "العلامات التجارية",
        "sidebar.clients": "العملاء",
        "sidebar.reservations": "الحجوزات",
        "sidebar.maintenances": "الصيانة",
        "sidebar.reinitialiser": "إعادة تعيين البيانات",

        // --- Tableau de bord ---
        "dashboard.titre": "لوحة القيادة",
        "dashboard.sousTitre": "نظرة عامة على أسطول السيارات",
        "dashboard.periode": "الفترة :",
        "dashboard.categorie": "الفئة :",
        "dashboard.tout": "الكل",
        "dashboard.jour": "اليوم",
        "dashboard.semaine": "الأسبوع",
        "dashboard.mois": "الشهر",
        "dashboard.annee": "السنة",
        "dashboard.toutes": "الكل",
        "dashboard.graphique.statuts": "السيارات حسب الحالة",
        "dashboard.graphique.carburants": "التوزيع حسب الوقود",
        "dashboard.graphique.reservationsCategorie": "الحجوزات حسب الفئة",
        "dashboard.graphique.revenusmensuels": "الإيرادات الشهرية (درهم)",
        "dashboard.graphique.coutsMaintenance": "تكاليف الصيانة",

        // --- KPI ---
        "kpi.totalVehicules": "إجمالي السيارات",
        "kpi.vehiculesDisponibles": "السيارات المتوفرة",
        "kpi.vehiculesMaintenance": "سيارات قيد الصيانة",
        "kpi.totalClients": "إجمالي العملاء",
        "kpi.reservationsActives": "الحجوزات النشطة",
        "kpi.chiffreAffaires": "رقم المعاملات المقدر (درهم)",
        "kpi.resume.totalVehicules": "جميع الحالات",
        "kpi.resume.vehiculesDisponibles": "{pourcentage} % من الأسطول",
        "kpi.resume.vehiculesMaintenance": "تدخلات جارية",
        "kpi.resume.totalClients": "عملاء مسجلون",
        "kpi.resume.reservationsActives": "قيد التنفيذ",
        "kpi.resume.chiffreAffaires": "باستثناء الحجوزات الملغاة",

        // --- Mois (graphique ligne) ---
        "mois.janvier": "يناير",
        "mois.fevrier": "فبراير",
        "mois.mars": "مارس",
        "mois.avril": "أبريل",
        "mois.mai": "ماي",
        "mois.juin": "يونيو",
        "mois.juillet": "يوليوز",
        "mois.aout": "غشت",
        "mois.septembre": "شتنبر",
        "mois.octobre": "أكتوبر",
        "mois.novembre": "نونبر",
        "mois.decembre": "دجنبر",

        // --- Titres des entités ---
        "vehicules.titre": "السيارات",
        "marques.titre": "العلامات التجارية",
        "clients.titre": "العملاء",
        "reservations.titre": "الحجوزات",
        "maintenances.titre": "الصيانة",
        "entite.vehicule": "سيارة",
        "entite.marque": "علامة تجارية",
        "entite.client": "عميل",
        "entite.reservation": "حجز",
        "entite.maintenance": "صيانة",

        // --- CRUD générique ---
        "crud.ajouter": "إضافة",
        "crud.exporterCSV": "تصدير CSV",
        "crud.exporterPDF": "تصدير PDF",
        "crud.rechercher": "بحث...",
        "crud.tousStatuts": "كل الحالات",
        "crud.toutesCategories": "كل الفئات",
        "crud.tousSegments": "كل الشرائح",
        "crud.toutesVilles": "كل المدن",
        "crud.tousTypes": "كل الأنواع",
        "crud.parPage": "/ صفحة",
        "crud.actions": "الإجراءات",
        "crud.details": "التفاصيل",
        "crud.modifier": "تعديل",
        "crud.supprimer": "حذف",
        "crud.annuler": "إلغاء",
        "crud.enregistrer": "حفظ",
        "crud.retour": "العودة إلى القائمة",
        "crud.confirmer": "تأكيد",
        "crud.compteur": "عرض {debut}–{fin} من {total}",
        "crud.precedent": "السابق",
        "crud.suivant": "التالي",
        "crud.aucunResultat": "لا توجد نتائج.",

        // --- Titres des formulaires ---
        "crud.ajout.vehicules": "إضافة سيارة",
        "crud.ajout.marques": "إضافة علامة تجارية",
        "crud.ajout.clients": "إضافة عميل",
        "crud.ajout.reservations": "إضافة حجز",
        "crud.ajout.maintenances": "إضافة صيانة",
        "crud.modif.vehicules": "تعديل السيارة",
        "crud.modif.marques": "تعديل العلامة التجارية",
        "crud.modif.clients": "تعديل العميل",
        "crud.modif.reservations": "تعديل الحجز",
        "crud.modif.maintenances": "تعديل الصيانة",

        // --- Titres des fiches Détails ---
        "details.titre.vehicules": "تفاصيل السيارة",
        "details.titre.marques": "تفاصيل العلامة التجارية",
        "details.titre.clients": "تفاصيل العميل",
        "details.titre.reservations": "تفاصيل الحجز",
        "details.titre.maintenances": "تفاصيل الصيانة",

        // --- Validation des formulaires ---
        "crud.erreur.obligatoire": "هذا الحقل مطلوب.",
        "crud.erreur.email": "البريد الإلكتروني غير صالح.",
        "crud.erreur.telephone": "يجب أن يتكون الهاتف من 10 أرقام تبدأ بـ 05 أو 06 أو 07.",
        "crud.erreur.plaque": "صيغة رقم التسجيل غير صحيحة (مثال: 123-A-45).",
        "crud.erreur.nombrePositif": "يجب أن تكون القيمة رقماً أكبر من 0.",
        "crud.erreur.annee": "يجب أن تكون السنة بين 1990 والسنة الحالية.",
        "crud.erreur.dates": "يجب أن يكون تاريخ النهاية مساوياً أو بعد تاريخ البداية.",
        "crud.erreur.selection": "يرجى اختيار قيمة صالحة.",
        "crud.erreur.doublon": "هذه القيمة موجودة مسبقاً.",
        "crud.erreur.indisponible": "هذه السيارة غير متاحة.",

        // --- Messages SweetAlert2 ---
        "crud.succes.ajout": "تمت إضافة السجل بنجاح.",
        "crud.succes.modification": "تم تعديل السجل بنجاح.",
        "crud.succes.suppression": "تم حذف السجل بنجاح.",
        "crud.succes.reinitialisation": "تمت استعادة البيانات الأصلية.",
        "crud.succes.pdf": "تم إنشاء ملف PDF بنجاح.",
        "crud.confirmation.suppression.titre": "تأكيد الحذف",
        "crud.confirmation.suppression.texte": "هل تريد فعلاً حذف « {nom} » ؟ لا يمكن التراجع عن هذا الإجراء.",
        "crud.confirmation.suppression.bouton": "حذف",
        "crud.suppressionBloquee.titre": "لا يمكن الحذف",
        "crud.suppressionBloquee.marque": "هذه العلامة التجارية مرتبطة بـ {n} سيارة.",
        "crud.suppressionBloquee.vehicule": "هذه السيارة مرتبطة بـ {n} حجز أو صيانة.",
        "crud.suppressionBloquee.client": "هذا العميل مرتبط بـ {n} حجز.",
        "crud.reinitialiser.titre": "إعادة تعيين البيانات ؟",
        "crud.reinitialiser.texte": "سيتم استعادة جميع البيانات الأصلية.",
        "crud.reinitialiser.bouton": "إعادة تعيين",
        "crud.exportCSV.vide": "لا توجد بيانات للتصدير.",
        "crud.choisir": "— اختر —",
        "crud.erreur.url": "يجب أن يبدأ رابط الصورة بـ http:// أو https://.",
        "fallback.marque": "علامة تجارية محذوفة",
        "fallback.vehicule": "سيارة محذوفة",
        "fallback.client": "عميل محذوف",
        "alt.photo.vehicule": "صورة السيارة {modele}",
        "resume.vehicules": "{total} سيارة، {maintenance} قيد الصيانة، {disponibles} متوفرة. الإيراد المحتمل: {potentiel} درهم/يوم.",
        "resume.marques": "{total} علامة تجارية، {actives} نشطة، {inactives} غير نشطة.",
        "resume.clients": "{total} عميل، {particuliers} أفراد، {entreprises} شركات.",
        "resume.reservations": "{total} حجز، {enCours} قيد التنفيذ. رقم المعاملات: {montant} درهم.",
        "resume.maintenances": "{total} عملية صيانة، {enCours} قيد التنفيذ، {planifiees} مبرمجة. التكلفة الإجمالية: {cout} درهم.",
        "graphique.serie.revenus": "الإيرادات (درهم)",
        "graphique.serie.couts": "التكاليف (درهم)",
        "graphique.serie.reservations": "الحجوزات",
        "graphique.serie.nombre": "العدد",

        // --- Libellés des champs ---
        "champ.id": "المعرف",
        "champ.immatriculation": "رقم التسجيل",
        "champ.marque": "العلامة التجارية",
        "champ.modele": "الطراز",
        "champ.categorie": "الفئة",
        "champ.annee": "السنة",
        "champ.carburant": "الوقود",
        "champ.kilometrage": "عدد الكيلومترات",
        "champ.prixJour": "السعر اليومي (درهم)",
        "champ.statut": "الحالة",
        "champ.nom": "الاسم",
        "champ.paysOrigine": "بلد الأصل",
        "champ.segment": "الشريحة",
        "champ.nombreModeles": "عدد الطرازات",
        "champ.nomComplet": "الاسم الكامل",
        "champ.email": "البريد الإلكتروني",
        "champ.telephone": "الهاتف",
        "champ.ville": "المدينة",
        "champ.typeClient": "نوع العميل",
        "champ.permisNumero": "رقم رخصة السياقة",
        "champ.dateInscription": "تاريخ التسجيل",
        "champ.vehicule": "السيارة",
        "champ.client": "العميل",
        "champ.dateDebut": "تاريخ البداية",
        "champ.dateFin": "تاريخ النهاية",
        "champ.nbJours": "عدد الأيام",
        "champ.montantTotal": "المبلغ الإجمالي (درهم)",
        "champ.typeIntervention": "نوع التدخل",
        "champ.dateIntervention": "تاريخ التدخل",
        "champ.cout": "التكلفة (درهم)",
        "champ.garage": "الورشة",
        "champ.photo": "الصورة (رابط)",
        "champ.actions": "الإجراءات"
    },

    en: {
        // --- Navbar & rôles ---
        "navbar.langue": "Language",
        "navbar.deconnexion": "Log out",

        // --- Page de connexion ---
        "login.sousTitre": "Car fleet management",
        "login.email": "Email address",
        "login.motDePasse": "Password",
        "login.btnConnexion": "Sign in",
        "login.demo.titre": "Demo account:",
        "login.demo.proprietaire": "Owner:",
        "login.demo.remplir": "Fill",
        "login.erreurChamps": "Please enter your email and password.",
        "login.erreurEmail": "Invalid email address.",
        "login.erreurIdentifiants": "Incorrect email or password.",
        "login.succes": "Login successful.",
        "login.afficherMdp": "Show password",
        "login.masquerMdp": "Hide password",

        // --- Sidebar ---
        "sidebar.navigation": "Navigation",
        "sidebar.dashboard": "Dashboard",
        "sidebar.vehicules": "Vehicles",
        "sidebar.marques": "Brands",
        "sidebar.clients": "Customers",
        "sidebar.reservations": "Reservations",
        "sidebar.maintenances": "Maintenance",
        "sidebar.reinitialiser": "Reset data",

        // --- Tableau de bord ---
        "dashboard.titre": "Dashboard",
        "dashboard.sousTitre": "Overview of the car fleet",
        "dashboard.periode": "Period:",
        "dashboard.categorie": "Category:",
        "dashboard.tout": "All",
        "dashboard.jour": "Day",
        "dashboard.semaine": "Week",
        "dashboard.mois": "Month",
        "dashboard.annee": "Year",
        "dashboard.toutes": "All",
        "dashboard.graphique.statuts": "Vehicles by status",
        "dashboard.graphique.carburants": "Distribution by fuel",
        "dashboard.graphique.reservationsCategorie": "Reservations by category",
        "dashboard.graphique.revenusmensuels": "Monthly revenue (MAD)",
        "dashboard.graphique.coutsMaintenance": "Maintenance costs",

        // --- KPI ---
        "kpi.totalVehicules": "Total vehicles",
        "kpi.vehiculesDisponibles": "Available vehicles",
        "kpi.vehiculesMaintenance": "Vehicles under maintenance",
        "kpi.totalClients": "Total customers",
        "kpi.reservationsActives": "Active reservations",
        "kpi.chiffreAffaires": "Estimated revenue (MAD)",
        "kpi.resume.totalVehicules": "All statuses combined",
        "kpi.resume.vehiculesDisponibles": "{pourcentage} % of the fleet",
        "kpi.resume.vehiculesMaintenance": "Ongoing interventions",
        "kpi.resume.totalClients": "Registered customers",
        "kpi.resume.reservationsActives": "Ongoing",
        "kpi.resume.chiffreAffaires": "Excluding cancelled reservations",

        // --- Mois (graphique ligne) ---
        "mois.janvier": "January",
        "mois.fevrier": "February",
        "mois.mars": "March",
        "mois.avril": "April",
        "mois.mai": "May",
        "mois.juin": "June",
        "mois.juillet": "July",
        "mois.aout": "August",
        "mois.septembre": "September",
        "mois.octobre": "October",
        "mois.novembre": "November",
        "mois.decembre": "December",

        // --- Titres des entités ---
        "vehicules.titre": "Vehicles",
        "marques.titre": "Brands",
        "clients.titre": "Customers",
        "reservations.titre": "Reservations",
        "maintenances.titre": "Maintenance",
        "entite.vehicule": "vehicle",
        "entite.marque": "brand",
        "entite.client": "customer",
        "entite.reservation": "reservation",
        "entite.maintenance": "maintenance",

        // --- CRUD générique ---
        "crud.ajouter": "Add",
        "crud.exporterCSV": "Export CSV",
        "crud.exporterPDF": "Export PDF",
        "crud.rechercher": "Search...",
        "crud.tousStatuts": "All statuses",
        "crud.toutesCategories": "All categories",
        "crud.tousSegments": "All segments",
        "crud.toutesVilles": "All cities",
        "crud.tousTypes": "All types",
        "crud.parPage": "/ page",
        "crud.actions": "Actions",
        "crud.details": "Details",
        "crud.modifier": "Edit",
        "crud.supprimer": "Delete",
        "crud.annuler": "Cancel",
        "crud.enregistrer": "Save",
        "crud.retour": "Back to list",
        "crud.confirmer": "Confirm",
        "crud.compteur": "Showing {debut}–{fin} of {total}",
        "crud.precedent": "Previous",
        "crud.suivant": "Next",
        "crud.aucunResultat": "No results found.",

        // --- Titres des formulaires ---
        "crud.ajout.vehicules": "Add a vehicle",
        "crud.ajout.marques": "Add a brand",
        "crud.ajout.clients": "Add a customer",
        "crud.ajout.reservations": "Add a reservation",
        "crud.ajout.maintenances": "Add a maintenance",
        "crud.modif.vehicules": "Edit vehicle",
        "crud.modif.marques": "Edit brand",
        "crud.modif.clients": "Edit customer",
        "crud.modif.reservations": "Edit reservation",
        "crud.modif.maintenances": "Edit maintenance",

        // --- Titres des fiches Détails ---
        "details.titre.vehicules": "Vehicle details",
        "details.titre.marques": "Brand details",
        "details.titre.clients": "Customer details",
        "details.titre.reservations": "Reservation details",
        "details.titre.maintenances": "Maintenance details",

        // --- Validation des formulaires ---
        "crud.erreur.obligatoire": "This field is required.",
        "crud.erreur.email": "Invalid email address.",
        "crud.erreur.telephone": "Phone must contain 10 digits starting with 05, 06 or 07.",
        "crud.erreur.plaque": "Invalid registration format (e.g. 123-A-45).",
        "crud.erreur.nombrePositif": "The value must be a number greater than 0.",
        "crud.erreur.annee": "The year must be between 1990 and the current year.",
        "crud.erreur.dates": "The end date must be on or after the start date.",
        "crud.erreur.selection": "Please select a valid option.",
        "crud.erreur.doublon": "This value already exists.",
        "crud.erreur.indisponible": "This vehicle is not available.",

        // --- Messages SweetAlert2 ---
        "crud.succes.ajout": "Record added successfully.",
        "crud.succes.modification": "Record updated successfully.",
        "crud.succes.suppression": "Record deleted successfully.",
        "crud.succes.reinitialisation": "Original data restored.",
        "crud.succes.pdf": "PDF generated successfully.",
        "crud.confirmation.suppression.titre": "Confirm deletion",
        "crud.confirmation.suppression.texte": "Do you really want to delete \"{nom}\"? This action cannot be undone.",
        "crud.confirmation.suppression.bouton": "Delete",
        "crud.suppressionBloquee.titre": "Cannot delete",
        "crud.suppressionBloquee.marque": "This brand is linked to {n} vehicle(s).",
        "crud.suppressionBloquee.vehicule": "This vehicle is linked to {n} reservation(s) or maintenance(s).",
        "crud.suppressionBloquee.client": "This customer is linked to {n} reservation(s).",
        "crud.reinitialiser.titre": "Reset data?",
        "crud.reinitialiser.texte": "All original data will be restored.",
        "crud.reinitialiser.bouton": "Reset",
        "crud.exportCSV.vide": "No data to export.",
        "crud.choisir": "— Select —",
        "crud.erreur.url": "The image URL must start with http:// or https://.",
        "fallback.marque": "Deleted brand",
        "fallback.vehicule": "Deleted vehicle",
        "fallback.client": "Deleted customer",
        "alt.photo.vehicule": "Photo of vehicle {modele}",
        "resume.vehicules": "{total} vehicles, {maintenance} under maintenance, {disponibles} available. Potential revenue: {potentiel} MAD/day.",
        "resume.marques": "{total} brands, {actives} active, {inactives} inactive.",
        "resume.clients": "{total} customers, {particuliers} individuals, {entreprises} companies.",
        "resume.reservations": "{total} reservations, {enCours} ongoing. Revenue: {montant} MAD.",
        "resume.maintenances": "{total} maintenances, {enCours} ongoing, {planifiees} scheduled. Total cost: {cout} MAD.",
        "graphique.serie.revenus": "Revenue (MAD)",
        "graphique.serie.couts": "Costs (MAD)",
        "graphique.serie.reservations": "Reservations",
        "graphique.serie.nombre": "Count",

        // --- Libellés des champs ---
        "champ.id": "ID",
        "champ.immatriculation": "Registration",
        "champ.marque": "Brand",
        "champ.modele": "Model",
        "champ.categorie": "Category",
        "champ.annee": "Year",
        "champ.carburant": "Fuel",
        "champ.kilometrage": "Mileage",
        "champ.prixJour": "Price / day (MAD)",
        "champ.statut": "Status",
        "champ.nom": "Name",
        "champ.paysOrigine": "Country of origin",
        "champ.segment": "Segment",
        "champ.nombreModeles": "Number of models",
        "champ.nomComplet": "Full name",
        "champ.email": "Email",
        "champ.telephone": "Phone",
        "champ.ville": "City",
        "champ.typeClient": "Customer type",
        "champ.permisNumero": "Licence no.",
        "champ.dateInscription": "Registration date",
        "champ.vehicule": "Vehicle",
        "champ.client": "Customer",
        "champ.dateDebut": "Start date",
        "champ.dateFin": "End date",
        "champ.nbJours": "Number of days",
        "champ.montantTotal": "Total amount (MAD)",
        "champ.typeIntervention": "Intervention type",
        "champ.dateIntervention": "Intervention date",
        "champ.cout": "Cost (MAD)",
        "champ.garage": "Garage",
        "champ.photo": "Photo (URL)",
        "champ.actions": "Actions"
    }
};

// Valeurs métier stockées en français, traduites uniquement à l'affichage
const traductionsValeurs = {
    fr: {
        "Disponible": "Disponible",
        "Loué": "Loué",
        "Maintenance": "Maintenance",
        "Active": "Active",
        "Inactive": "Inactive",
        "En cours": "En cours",
        "Terminée": "Terminée",
        "Annulée": "Annulée",
        "Planifiée": "Planifiée",
        "Citadine": "Citadine",
        "SUV": "SUV",
        "Berline": "Berline",
        "Utilitaire": "Utilitaire",
        "Économique": "Économique",
        "Standard": "Standard",
        "Premium": "Premium",
        "Particulier": "Particulier",
        "Entreprise": "Entreprise",
        "Vidange": "Vidange",
        "Pneus": "Pneus",
        "Freins": "Freins",
        "Contrôle": "Contrôle",
        "Réparation": "Réparation",
        "Diesel": "Diesel",
        "Essence": "Essence",
        "Hybride": "Hybride",
        "Électrique": "Électrique"
    },
    ar: {
        "Disponible": "متوفر",
        "Loué": "مؤجر",
        "Maintenance": "قيد الصيانة",
        "Active": "نشطة",
        "Inactive": "غير نشطة",
        "En cours": "قيد التنفيذ",
        "Terminée": "منتهية",
        "Annulée": "ملغاة",
        "Planifiée": "مبرمجة",
        "Citadine": "حضرية",
        "SUV": "رباعية الدفع",
        "Berline": "سيدان",
        "Utilitaire": "نفعية",
        "Économique": "اقتصادية",
        "Standard": "قياسية",
        "Premium": "فاخرة",
        "Particulier": "فرد",
        "Entreprise": "شركة",
        "Vidange": "تغيير الزيت",
        "Pneus": "الإطارات",
        "Freins": "الفرامل",
        "Contrôle": "الفحص",
        "Réparation": "إصلاح",
        "Diesel": "ديزل",
        "Essence": "بنزين",
        "Hybride": "هجين",
        "Électrique": "كهربائي"
    },
    en: {
        "Disponible": "Available",
        "Loué": "Rented",
        "Maintenance": "Maintenance",
        "Active": "Active",
        "Inactive": "Inactive",
        "En cours": "Ongoing",
        "Terminée": "Completed",
        "Annulée": "Cancelled",
        "Planifiée": "Scheduled",
        "Citadine": "City car",
        "SUV": "SUV",
        "Berline": "Sedan",
        "Utilitaire": "Van",
        "Économique": "Budget",
        "Standard": "Standard",
        "Premium": "Premium",
        "Particulier": "Individual",
        "Entreprise": "Company",
        "Vidange": "Oil change",
        "Pneus": "Tires",
        "Freins": "Brakes",
        "Contrôle": "Inspection",
        "Réparation": "Repair",
        "Diesel": "Diesel",
        "Essence": "Petrol",
        "Hybride": "Hybrid",
        "Électrique": "Electric"
    }
};

// Langue active (partagée avec les autres scripts)
const LANGUE_PAR_DEFAUT = "fr";
let langueActive = LANGUE_PAR_DEFAUT;

function obtenirLangueActive() {
    return langueActive;
}

// Traduire une clé avec remplacement optionnel de paramètres {nom}
function traduire(cle, parametres) {
    const dictionnaire = traductions[langueActive];
    let texte = dictionnaire[cle];
    if (texte === undefined) {
        texte = traductions[LANGUE_PAR_DEFAUT][cle];
    }
    if (texte === undefined) {
        texte = cle;
    }
    if (parametres) {
        const noms = Object.keys(parametres);
        for (let i = 0; i < noms.length; i++) {
            const nom = noms[i];
            texte = texte.split("{" + nom + "}").join(String(parametres[nom]));
        }
    }
    return texte;
}

// Traduire une valeur métier stockée en français
function traduireValeur(valeur) {
    const dictionnaire = traductionsValeurs[langueActive];
    if (dictionnaire && dictionnaire[valeur] !== undefined) {
        return dictionnaire[valeur];
    }
    if (traductionsValeurs.fr[valeur] !== undefined) {
        return traductionsValeurs.fr[valeur];
    }
    return valeur;
}

// Appliquer une langue à toute la page (textes, placeholders, options, RTL)
function appliquerLangue(codeLangue) {
    // 1. Vérifier le code de langue demandé
    let codeValide = LANGUE_PAR_DEFAUT;
    if (traductions[codeLangue]) {
        codeValide = codeLangue;
    }
    langueActive = codeValide;

    // 2. Mettre à jour l'attribut lang et la direction (arabe = rtl)
    document.documentElement.lang = codeValide;
    if (codeValide === "ar") {
        document.documentElement.dir = "rtl";
    } else {
        document.documentElement.dir = "ltr";
    }

    // 3. Traduire tous les textes marqués data-i18n
    const elementsTraduisibles = document.querySelectorAll("[data-i18n]");
    for (let i = 0; i < elementsTraduisibles.length; i++) {
        const cle = elementsTraduisibles[i].getAttribute("data-i18n");
        elementsTraduisibles[i].textContent = traduire(cle);
    }

    // 4. Traduire tous les placeholders marqués data-i18n-placeholder
    const champsTraduisibles = document.querySelectorAll("[data-i18n-placeholder]");
    for (let i = 0; i < champsTraduisibles.length; i++) {
        const cle = champsTraduisibles[i].getAttribute("data-i18n-placeholder");
        champsTraduisibles[i].setAttribute("placeholder", traduire(cle));
    }

    // 5. Traduire les options des listes déroulantes (valeurs métier + pagination)
    const options = document.querySelectorAll("option");
    for (let i = 0; i < options.length; i++) {
        const option = options[i];
        if (option.hasAttribute("data-i18n")) {
            continue;
        }
        const selectParent = option.parentElement;
        const idSelect = selectParent ? selectParent.id : "";
        if (idSelect.indexOf("pagination") === 0) {
            option.textContent = option.value + " " + traduire("crud.parPage");
        } else {
            const valeurTraduite = traductionsValeurs[codeValide][option.value];
            if (valeurTraduite !== undefined) {
                option.textContent = valeurTraduite;
            }
        }
    }

    // 6. Synchroniser le ou les sélecteurs de langue
    const selecteurs = document.querySelectorAll("#selecteurLangue");
    for (let i = 0; i < selecteurs.length; i++) {
        selecteurs[i].value = codeValide;
    }

    // 7. Sauvegarder le choix dans localStorage
    localStorage.setItem("langue", codeValide);

    console.log("Langue appliquée :", codeValide, "| Direction :", document.documentElement.dir);

    // 8. Prévenir les modules qui affichent du contenu dynamique
    const evenementLangue = new CustomEvent("langueChangee", {
        detail: { langue: codeValide, direction: document.documentElement.dir }
    });
    document.dispatchEvent(evenementLangue);
}

// Brancher le sélecteur de langue et appliquer la langue sauvegardée
function initialiserI18n() {
    const selecteurs = document.querySelectorAll("#selecteurLangue");
    for (let i = 0; i < selecteurs.length; i++) {
        selecteurs[i].addEventListener("change", function(evenement) {
            appliquerLangue(evenement.target.value);
        });
    }

    const langueStockee = localStorage.getItem("langue");
    if (langueStockee !== null && traductions[langueStockee]) {
        appliquerLangue(langueStockee);
    } else {
        appliquerLangue(LANGUE_PAR_DEFAUT);
    }

    console.log("Sélecteur de langue prêt :", selecteurs.length + " présent(s)");
}

initialiserI18n();
