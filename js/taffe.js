document.addEventListener("DOMContentLoaded", () => {
    const nomUtilisateurEl = document.querySelector('.nom-utilisateur');
    const utilisateurConnecte = localStorage.getItem('pycompta_current_user');
    if (nomUtilisateurEl && utilisateurConnecte) {
        nomUtilisateurEl.textContent = utilisateurConnecte;
    } else if (nomUtilisateurEl) {
        nomUtilisateurEl.textContent = "Invité";
    }
    const generateBtn = document.getElementById("generateBtn");
    generateBtn.onclick = function(){window.location.href='bilan.html';  alert("États financiers générés avec succès !");}
    // MOTEUR COMPTABLE et GRAPHIQUE
    function rafraichirTableauDeBord() {
        const journal = JSON.parse(localStorage.getItem('py_compta_db')) || [];
        let totalActifs = 0, totalPassifs = 0, totalProduits = 0, totalCharges = 0;
        const comptegestion = {};

        journal.forEach(ecriture => {
            const compte = ecriture.account.toString();
            const debit = parseFloat(ecriture.debit || 0);
            const credit = parseFloat(ecriture.credit || 0);
            const date = ecriture.date;

            if (!comptegestion[date]) comptegestion[date] = { produits: 0, charges: 0 };

            if (compte.match(/^(2|3|5|41)/)) {         
                totalActifs += (debit - credit);
            } else if (compte.match(/^(1|16|40)/)) {   
                totalPassifs += (credit - debit);
            } else if (compte.startsWith('7')) {       
                totalProduits += credit;
                comptegestion[date].produits += credit;
            } else if (compte.startsWith('6')) {       
                totalCharges += debit;
                comptegestion[date].charges += debit;
            }
        });
        const resultatNet = totalActifs - totalPassifs;
        const elementResultat = document.getElementById('dash-produits');
        const carteResultat = document.getElementById('bran');
        const affichageActifs = document.getElementById('dash-actifs');
        const affichagePassifs = document.getElementById('dash-passifs');

        affichageActifs.innerHTML = `${totalActifs.toLocaleString()} <small>FC</small>`;
        affichagePassifs.innerHTML = `${totalPassifs.toLocaleString()} <small>FC</small>`;
        elementResultat.innerHTML = `${resultatNet.toLocaleString()} <small>FC</small>`;

        if (resultatNet < 0) {
            elementResultat.style.color = '#ef4444';
            carteResultat.style.background = '#ef44444a';
        }
        const zoneCanvas = document.getElementById('evolutionChart');   
        const crayon = zoneCanvas.getContext('2d');
        const dates = Object.keys(comptegestion).sort();

        if (window.monGraphique) window.monGraphique.destroy();

        window.monGraphique = new Chart(crayon, {
            type: 'bar',
            data: {
                labels: dates,
                datasets: [
                    {
                        label: 'Produits (recettes)',
                        data: dates.map(d => comptegestion[d].produits),
                        borderColor: '#ff7abf',
                        backgroundColor: 'rgba(244, 114, 181, 0.37)',
                    },
                    {
                        label: 'Charges (Dépenses)',
                        data: dates.map(d => comptegestion[d].charges),
                        borderColor: '#60a5fa',
                        backgroundColor: 'rgba(96, 165, 250, 0.36)',
                    }
                ]
            },
            options: {
                maintainAspectRatio: false,
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: 'rgba(255,255,255,0.6)' } },
                    x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.6)' } }
                }
            }
        });
    }
    rafraichirTableauDeBord();
});
function handleLogout() {
    localStorage.removeItem('pycompta_current_user');
    window.location.href = 'index.html';
}