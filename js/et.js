function generateAll() {
    const journal = JSON.parse(localStorage.getItem('py_compta_db')) || [];
    const balances = {};

    journal.forEach(function(e) {
        if(!balances[e.account]) balances[e.account] = { d: 0, c: 0 };
        balances[e.account].d += parseInt(e.debit || 0);
        balances[e.account].c += parseInt(e.credit || 0);
    });

    let tActif = 0, tPassif = 0, tCharges = 0, tProduits = 0;
    let encaissements = 0, decaissements = 0;

    const bodyActif = document.getElementById('bodyActif');
    const bodyPassif = document.getElementById('bodyPassif');
    const bodyRes = document.getElementById('bodyResultat');

   Object.keys(balances).sort().forEach(acc => {
    const solde = balances[acc].d - balances[acc].c;
    const absSolde = Math.abs(solde);

    if (acc.match(/^(2|3|5|41)/)) {
        tActif += absSolde;
        if (bodyActif) bodyActif.innerHTML += `<tr><td>${acc}</td><td class="valeur">${absSolde.toLocaleString()}</td></tr>`;
    } else if (acc.match(/^[1-5]/)) {
        tPassif += absSolde;
        if (bodyPassif) bodyPassif.innerHTML += `<tr><td>${acc}</td><td class="valeur">${absSolde.toLocaleString()}</td></tr>`;
    }
    
    if (acc.startsWith('6')) {
        tCharges += absSolde;
        if (bodyRes) bodyRes.innerHTML += `<tr><td>${acc} - Charges</td><td class="valeur">${absSolde.toLocaleString()}</td><td class="valeur">-</td></tr>`;
    }
    if (acc.startsWith('7')) {
        tProduits += absSolde;
        if (bodyRes) bodyRes.innerHTML += `<tr><td>${acc} - Produits</td><td class="valeur">-</td><td class="valeur">${absSolde.toLocaleString()}</td></tr>`;
    }

    if (acc.startsWith('5')) {
        encaissements += balances[acc].d;
        decaissements += balances[acc].c;
    }
    });
    const resultatNet = tProduits - tCharges;
    const totalActifEl = document.getElementById('totalActif');
    const totalPassifEl = document.getElementById('totalPassif');
    if (totalActifEl) totalActifEl.innerText = tActif.toLocaleString();
    if (totalPassifEl) totalPassifEl.innerText = (tPassif + resultatNet).toLocaleString(); 

    const resEl = document.getElementById('valFinalResultat');
    if (resEl) {
        resEl.innerText = resultatNet.toLocaleString() + " FC";
        resEl.className = resultatNet >= 0 ? "valeur resultat-positif" : "valeur resultat-negatif";
    }
}

window.onload = generateAll;