
const planComptable = {
    "10": "Capital", "101": "Capital social", "11": "Réserves", "12": "Report à nouveau",
    "13": "Résultat net", "16": "Emprunts", "21": "Immo. incorporelles", "22": "Terrains", 
    "23": "Bâtiments", "24": "Matériel", "311": "Marchandises", "401": "Fournisseurs", 
    "411": "Clients", "44": "État & TVA", "521": "Banque", "571": "Caisse",
    "60": "Achats cd marchandises", "6031": "Variation des stocks", "61": "Transports", "70": "Ventes",
    "659": "Charges de dépréciation", "701": "ventes de marchandises", "90": "Produits divers"
};
function genererBalance() {
    const ecritures = JSON.parse(localStorage.getItem('py_compta_db')) || [];
    const tableBody = document.getElementById("corpsTableauBalance");
    tableBody.innerHTML = "";
    //Accumulation et séparation (Ouvertures vs Mouvements)
    let balanceMap = {};
    
    ecritures.forEach(ecriture => {
        let num = ecriture.account ? ecriture.account.trim() : "";
        let d = parseFloat(ecriture.debit) || 0;
        let c = parseFloat(ecriture.credit) || 0;

        // Si c'est la première fois qu'on croise ce compte, on l'initialise
        if (!balanceMap[num]) {
            balanceMap[num] = { 
                ouvD: 0, 
                ouvC: 0, 
                mvtD: 0, 
                mvtC: 0,
                // NOUVEAU : On sauvegarde le libellé que tu as tapé dans le journal
                libelleSaisi: ecriture.label ? ecriture.label.trim() : ""
            };
        }
        // On vérifie si c'est une ouverture (Date se terminant par le 1er Janvier)
        let estOuverture = ecriture.date && ecriture.date.endsWith("-01-01");
        if (estOuverture) {
            balanceMap[num].ouvD += d;
            balanceMap[num].ouvC += c;
        } else {
            balanceMap[num].mvtD += d;
            balanceMap[num].mvtC += c;
        }
    });
    // Calcul des soldes, cumul des totaux et injection HTML
    let totOuvD = 0, totOuvC = 0, totMvtD = 0, totMvtC = 0, totSolD = 0, totSolC = 0;
    Object.keys(balanceMap).sort().forEach(num => {
        let oD = balanceMap[num].ouvD;
        let oC = balanceMap[num].ouvC;
        let mD = balanceMap[num].mvtD;
        let mC = balanceMap[num].mvtC;
        let totalD = oD + mD;
        let totalC = oC + mC;
        let solD = totalD > totalC ? totalD - totalC : 0;
        let solC = totalC > totalD ? totalC - totalD : 0;
        totOuvD += oD; totOuvC += oC;
        totMvtD += mD; totMvtC += mC;
        totSolD += solD; totSolC += solC;
        // Cherche dans le dictionnaire OHADA ci-dessus
        // S'il n'y est pas, prend ce que tu as tapé dans le journal (libelleSaisi)
        // S'il n'y a rien dans le journal non plus, écrit "Compte X"
        let libelle = planComptable[num] || balanceMap[num].libelleSaisi || "Compte " + num;
        const formater = (val) => val > 0 ? val.toLocaleString('fr-FR') : "-";
        tableBody.innerHTML += `
            <tr>
                <td class="cellule-numerique">${num}</td>
                <td>${libelle}</td>
                <td class="val-cell" style="opacity:0.8; text-align:right;">${formater(oD)}</td>
                <td class="val-cell" style="opacity:0.8; text-align:right;">${formater(oC)}</td>
                <td class="val-cell" style="text-align:right;">${formater(mD)}</td>
                <td class="val-cell" style="text-align:right;">${formater(mC)}</td>
                <td class="val-cell" style="color: #38bdf8; font-weight: 600; text-align:right;">${formater(solD)}</td>
                <td class="val-cell" style="color: #f472b6; font-weight: 600; text-align:right;">${formater(solC)}</td>
            </tr>`;
    });
    //Affichage des totaux finaux
    document.getElementById("totOuvD").innerText = totOuvD.toLocaleString('fr-FR');
    document.getElementById("totOuvC").innerText = totOuvC.toLocaleString('fr-FR');
    document.getElementById("totMvtD").innerText = totMvtD.toLocaleString('fr-FR');
    document.getElementById("totMvtC").innerText = totMvtC.toLocaleString('fr-FR');
    document.getElementById("totSolD").innerText = totSolD.toLocaleString('fr-FR');
    document.getElementById("totSolC").innerText = totSolC.toLocaleString('fr-FR');
    const equiliOuvertures = (totOuvD === totOuvC);
    const equiliMouvements = (totMvtD === totMvtC);
    const equiliSoldes = (totSolD === totSolC);
    const estEquilibre = equiliOuvertures && equiliMouvements && equiliSoldes && (totMvtD > 0 || totOuvD > 0);
    const barre = document.getElementById("barreTotaux");
    const corps = document.getElementById("corpsPrincipal");
    if (barre && corps) {
        barre.className = `barre-totaux ${estEquilibre ? 'is-balanced' : 'is-unbalanced'}`;
        corps.classList.toggle("error-mode", !estEquilibre && (totMvtD !== 0 || totOuvD !== 0));
    }
};
genererBalance();