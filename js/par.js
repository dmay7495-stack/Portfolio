document.addEventListener("DOMContentLoaded", () => {
    // REDIRECTIONS SECURISEES
    const bu = document.getElementById('but');
    if (bu) {
        bu.onclick = function () {
            window.location.href = 'compte.html';
        };
    }
    // 4. CHARGEMENT & SAUVEGARDE
    const nomEntrepriseInput = document.getElementById('nomEntreprise');
    const adresseEntrepriseInput = document.getElementById('adresseEntreprise');
    const rccmEntrepriseInput = document.getElementById('rccmEntreprise');
    // Chargement des données au démarrage
    const infosEntreprise = JSON.parse(localStorage.getItem('pycompta_entreprise_infos'));
    if (infosEntreprise) {
        if (nomEntrepriseInput) nomEntrepriseInput.value = infosEntreprise.nom || "";
        if (adresseEntrepriseInput) adresseEntrepriseInput.value = infosEntreprise.adresse || "";
        if (rccmEntrepriseInput) rccmEntrepriseInput.value = infosEntreprise.rccm || "";
    }
    // Enregistrement 
    const btnEnregistrer = document.getElementById('btnEnregistrer');
    if (btnEnregistrer) {
        btnEnregistrer.addEventListener('click', () => {
            const nomSaisi = nomEntrepriseInput ? nomEntrepriseInput.value : "";
            const adresseSaisie = adresseEntrepriseInput ? adresseEntrepriseInput.value : "";
            const rccmSaisi = rccmEntrepriseInput ? rccmEntrepriseInput.value : "";
            const nouvellesInfos = {
                nom: nomSaisi,
                adresse: adresseSaisie,
                rccm: rccmSaisi
            };
            localStorage.setItem('pycompta_entreprise_infos', JSON.stringify(nouvellesInfos));
            alert("Informations de l'entreprise enregistrées avec succès !");
        });
    }
});