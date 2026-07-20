// 1. Initialisation de la base de données locale (Stockage dans le navigateur)
let écritures = JSON.parse(localStorage.getItem('py_compta_db')) || [
    { date: "2026-03-01", account: "521", label: "Apport Initial", debit: 5000000, credit: 0 },
    { date: "2026-03-01", account: "101", label: "Apport Initial", debit: 0, credit: 5000000 }
];
// 2. Supprimer une écriture
function deleteEntry(index) {
    if (confirm("Supprimer cette écriture ?")) {
        écritures.splice(index, 1); 
        renderJournal();
    }
}
// 3. Moteur d'affichage du Journal
function renderJournal() {
    const table = document.getElementById("journalTable");
    const barreTotaux = document.querySelector(".barre-totaux");
    const corpsPage = document.getElementById('le');
    let totalDébit = 0, totalCrédit = 0;
    // Boucle sur chaque écriture pour générer les lignes du tableau
    écritures.forEach((écriture, index) => {
        totalDébit += écriture.debit; 
        totalCrédit += écriture.credit;
        table.innerHTML += `
            <tr>
                <td>${écriture.date}</td>
                <td style="font-weight:bold; color:#38bdf8">${écriture.account}</td>
                <td>${écriture.label}</td>
                <td class="debit">${écriture.debit > 0 ? écriture.debit.toLocaleString() : "-"}</td>
                <td class="credit">${écriture.credit > 0 ? écriture.credit.toLocaleString() : "-"}</td>
                <td>
                    <button class="bouton-supprimer" onclick="deleteEntry(${index})">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            </tr>`;
    });
    document.getElementById("totalDebit").innerText = totalDébit.toLocaleString();
    document.getElementById("totalCredit").innerText = totalCrédit.toLocaleString();
    // Vérification du principe de la partie double
    if (totalDébit === totalCrédit && totalDébit > 0) {
        barreTotaux.classList.remove("is-unbalanced");
        corpsPage.classList.remove("eh");
        barreTotaux.classList.add("is-balanced"); 
    } else {
        barreTotaux.classList.remove("is-balanced");
        barreTotaux.classList.add("is-unbalanced"); 
    }
    localStorage.setItem('py_compta_db', JSON.stringify(écritures));
}
// 4. Ajouter une nouvelle écriture
function addEntry() {
    const date = document.getElementById("dateInput").value;
    const account = document.getElementById("accountInput").value;
    const label = document.getElementById("labelInput").value;
    const debit = parseFloat(document.getElementById("debitInput").value) || 0;
    const credit = parseFloat(document.getElementById("creditInput").value) || 0;
    // Validation stricte : la date, le compte et le libellé sont obligatoires
    if (date && account && label) {
        écritures.push({ date, account, label, debit, credit });
        renderJournal(); // Relance le calcul et l'affichage complet
        // Réinitialisation des champs pour la saisie suivante (sauf la date pour aller plus vite)
        document.getElementById("accountInput").value = "";
        document.getElementById("debitInput").value = "";
        document.getElementById("creditInput").value = "";
    }
    localStorage.setItem('py_compta_db', JSON.stringify(écritures));
}
// Lancement automatique dès le chargement de la page
window.onload = renderJournal;
