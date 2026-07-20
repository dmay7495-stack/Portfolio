function handleRegister() {
    // 1. SÉLECTION DES ÉLÉMENTS (Exactement comme ton login)
    const utilisateur = document.getElementById('regNomUtilisateur');
    const motDePasse  = document.getElementById('regMotDePasse');
    const confirmMdp  = document.getElementById('regConfirmMotDePasse');
    const bouton      = document.getElementById('boutonInscription');
    const message     = document.getElementById('messageStatut');
    const carte       = document.getElementById('carte');
    const fond        = document.getElementById('corpsPrincipal');

    const nomSaisi     = utilisateur.value.trim();
    const mdpSaisi     = motDePasse.value;
    const confirmSaisi = confirmMdp.value;

    // BASE DE DONNÉES LOCALE
    let utilisateursInscrits = JSON.parse(localStorage.getItem('pycompta_users')) || {};

    // VÉRIFICATIONS
    let erreurTrouvee = false;
    let texteErreur = "";
    let inputEnErreur = null;

    if (!nomSaisi) {
        erreurTrouvee = true;
        texteErreur = "NOM D'UTILISATEUR REQUIS";
        inputEnErreur = utilisateur;
    } else if (!mdpSaisi) {
        erreurTrouvee = true;
        texteErreur = "MOT DE PASSE REQUIS";
        inputEnErreur = motDePasse;
    } else if (mdpSaisi !== confirmSaisi) {
        erreurTrouvee = true;
        texteErreur = "LES MOTS DE PASSE DIFFÈRENT";
        inputEnErreur = confirmMdp;
    } else if (utilisateursInscrits[nomSaisi]) {
        erreurTrouvee = true;
        texteErreur = "CET UTILISATEUR EXISTE DÉJÀ";
        inputEnErreur = utilisateur;
    }

    // 3. ACTIONS (Succès ou Erreur)
    if (!erreurTrouvee) {
        // --- SI TOUT EST BON ---
        
        // Sauvegarde du compte dans le localStorage
        utilisateursInscrits[nomSaisi] = { password: mdpSaisi };
        localStorage.setItem('pycompta_users', JSON.stringify(utilisateursInscrits));

        // Connexion automatique et directe !
        localStorage.setItem('pycompta_current_user', nomSaisi);
        sessionStorage.setItem("justLoggedIn", "true"); // Déclenchera l'écran de bienvenue

        // Animation de succès (La carte rétrécit et disparaît en fondu)
        message.innerText = "Inscription réussie ! Redirection...";
        message.style.color = "#10b981";      
        carte.style.opacity = "0";            
        carte.style.transform = "scale(0.9)";

        // On attend 0,6 seconde (temps de l'animation) puis on va sur le dashboard
        setTimeout(() => {
            window.location.href = "taffe.html";
        }, 600);

    } else {
        // --- SI C'EST FAUX (Copie conforme de ton code login !) ---
        message.innerText = texteErreur;
        message.style.color = "#ff4d4d";

        // On active les classes CSS d'erreur
        carte.classList.add('shake');
        bouton.classList.add('btn-error');
        fond.classList.add('error-mode'); // Fond rouge
        if (inputEnErreur) {
            inputEnErreur.classList.add('input-error'); // Case rouge
        }

        // On retire le tremblement (shake) après 0.5s pour pouvoir le rejouer au prochain clic
        setTimeout(() => {
            carte.classList.remove('shake');
        }, 500);

        // Au bout de 4 secondes, on calme le jeu et on remet l'interface par défaut
        setTimeout(() => {
            fond.classList.remove('error-mode');
            bouton.classList.remove('btn-error');
            if (inputEnErreur) {
                inputEnErreur.classList.remove('input-error');
            }
            message.innerText = "Création de compte";
            message.style.color = "#d9e88a";
        }, 4000);
    }
}