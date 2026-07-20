// Clé unique pour récupérer les données dans le LocalStorage
const CLE_BASE_DONNEES = 'py_compta_db';
/* FERMER LA MODALE*/
function closeModal() { 
    const modale = document.getElementById("invoiceModal");
    if (modale) {
        modale.style.display = "none"; 
    }
}
/*CALCULER ET AFFICHER LE GRAND LIVRE*/
function renderLedger() {
    const journal = JSON.parse(localStorage.getItem(CLE_BASE_DONNEES)) || [];
    const conteneurGrandLivre = document.getElementById('ledgerContainer');
    const dictionnairesComptes = {};
    let cumulGeneralDebit = 0;
    let cumulGeneralCredit = 0;
    conteneurGrandLivre.addEventListener('click', function() {
        alert('redirection !');
        window.location.href = 'jour.html';
    });
    // On regroupe les écritures par compte et on calcule les totaux généraux
    journal.forEach(ligne => {
        if (!dictionnairesComptes[ligne.account]) {
            dictionnairesComptes[ligne.account] = { 
                debits: [], 
                credits: [], 
                totalDebit: 0, 
                totalCredit: 0 
            };
        }
        const compteCible = dictionnairesComptes[ligne.account];
        if (ligne.debit > 0) {
            compteCible.debits.push(ligne);
            compteCible.totalDebit += ligne.debit;
            cumulGeneralDebit += ligne.debit;
        }
        if (ligne.credit > 0) {
            compteCible.credits.push(ligne);
            compteCible.totalCredit += ligne.credit;
            cumulGeneralCredit += ligne.credit;
        }
    });
    //Mise à jour des trois cartes du ruban supérieur 
    document.getElementById('totalDebits').innerText = cumulGeneralDebit.toLocaleString() + " FC";
    document.getElementById('totalCredits').innerText = cumulGeneralCredit.toLocaleString() + " FC";
    document.getElementById('totalSolde').innerText = (cumulGeneralDebit - cumulGeneralCredit).toLocaleString() + " FC";

    //Construction globale de la vue des comptes en T
    let htmlGlobal = "";
    Object.keys(dictionnairesComptes).forEach(nomCompte => {
        const donneesCompte = dictionnairesComptes[nomCompte];
        const soldeCalculé = donneesCompte.totalDebit - donneesCompte.totalCredit;
        const estDebiteur = soldeCalculé >= 0;
        htmlGlobal += `
            <div class="compte-t" style="cursor:pointer;">
                <div class="t-header"><h3>COMPTE : ${nomCompte}</h3></div>
                <div class="t-body">
                    <div class="t-col">
                        ${donneesCompte.debits.map(d => `
                            <div class="entry-line"><span>${d.date}</span><b>${d.debit.toLocaleString()}</b></div>
                        `).join('')}
                    </div>
                    <div class="t-col" style="border:none">
                        ${donneesCompte.credits.map(c => `
                            <div class="entry-line"><b>${c.credit.toLocaleString()}</b><span>${c.date}</span></div>
                        `).join('')}
                    </div>
                </div>
                <div class="solde-footer">
                    <span style="font-weight:800;">TOTAL : ${Math.abs(soldeCalculé).toLocaleString()}</span>
                    <span class="solde-tag ${estDebiteur ? 'debiteur' : 'crediteur'}">
                        ${estDebiteur ? 'Débiteur' : 'Créditeur'}
                    </span>
                </div>
            </div>`;
    });
    // Étape D : Une seule injection dans le DOM pour optimiser la fluidité et la vitesse
    conteneurGrandLivre.innerHTML = htmlGlobal;
}
/*RECHERCHE*/
function filterAccounts() {
    const saisieRecherche = document.getElementById('searchAccount').value.toLowerCase();
    const cartesComptes = document.getElementsByClassName('compte-t');
    for (let carte of cartesComptes) {
        // Si le texte de la carte contient le mot recherché, on l'affiche, sinon on la cache
        carte.style.display = "none";
        if (carte.innerText.toLowerCase().match(saisieRecherche)) {
            carte.style.display = "block";
        }
    }
}
// Déclenche l'affichage dès que la fenêtre charge
renderLedger();