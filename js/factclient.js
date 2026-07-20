const STORAGE_KEY = 'py_factures';

// Données par défaut 
let factures = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
    {
        id: "F-99201", 
        date: "07/03/2026", 
        client: "Samuel Nsasi", 
        montant: 25000, 
        items: [{ name: "Service Audit", qty: 1, price: 25000 }]
    }
];
const sauvegarder = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(factures));
// Affichage du tableau 
function afficherTableau() {
    const tableau = document.getElementById("tableauFactures");
    const texteRecherche = document.getElementById("champRecherche").value.toLowerCase();

    const facturesFiltrees = factures.filter(facture => 
        facture.client.toLowerCase().startsWith(texteRecherche)
    );

    // Générer le HTML
    tableau.innerHTML = facturesFiltrees.map(f => `
        <tr onclick="ouvrirModale('${f.id}')" oncontextmenu="marquerCommePayee(event, '${f.id}')" style="cursor: pointer;">
            <td>${f.date}</td>
            <td><strong>${f.id}</strong></td>
            <td style="${f.payee ? 'text-decoration: line-through; color: gray;' : ''}">
                ${f.client}
            </td>
            <td>${f.montant.toLocaleString()} FC</td>
            <td>
                <i class="fas fa-trash-alt" onclick="event.stopPropagation(); supprimerFacture('${f.id}')" style="color: red; border: none; background: none; cursor: pointer;">
                    
                </i>
            </td>
        </tr>
    `).join('');
}

// Ouvrir les détails (Modale)
function ouvrirModale(id) {
    const f = factures.find(facture => facture.id === id);
    if (!f) return;

    document.getElementById("numeroTicket").innerText = f.id;
    document.getElementById("clientTicket").innerText = f.client;
    document.getElementById("dateTicket").innerText = f.date;
    document.getElementById("totalTicket").innerText = `${f.montant.toLocaleString()} FC`;
    document.getElementById("taxeTicket").innerText = `${(f.montant * 0.16).toLocaleString()} FC`;

    document.getElementById("articlesTicket").innerHTML = f.items.map(item => `
        <div class="ligne-info">
            <span>${item.name} x${item.qty}</span>
            <span>${(item.qty * item.price).toLocaleString()} FC</span>
        </div>
    `).join('');

    document.getElementById("modaleFacture").style.display = "flex";
}

// Ajouter une facture
function ajouterFacture() {
    const client = prompt("Nom du client :");
    if (!client) return;

    const nbrArticles = parseInt(prompt("Combien d'articles différents ?"));
    if (isNaN(nbrArticles) || nbrArticles <= 0) return;

    let listeArticles = [];
    let totalFacture = 0;

    for (let i = 1; i <= nbrArticles; i++) {
        const nom = prompt(`Nom de l'article n°${i} :`);
        const qte = parseInt(prompt(`Quantité pour "${nom}" :`));
        const prix = parseFloat(prompt(`Prix unitaire pour "${nom}" (FC) :`));

        if (nom && !isNaN(qte) && !isNaN(prix)) {
            const sousTotal = qte * prix;
            totalFacture += sousTotal;
            listeArticles.push({ name: nom, qty: qte, price: prix });
        }
    }

    if (listeArticles.length === 0) return;

    factures.push({
        id: `F-24072007`,
        date: new Date().toLocaleDateString(),
        client: client,
        montant: totalFacture,
        payee: false, // Pas encore payée par défaut
        items: listeArticles
    });

    sauvegarder();
    afficherTableau();
}

// Supprimer une facture
function supprimerFacture(id) {
    if (confirm("Supprimer cette facture ?")) {
        factures = factures.filter(f => f.id !== id);
        sauvegarder();
        afficherTableau();
    }
}

// Fermer la modale
function fermerModale() { 
    document.getElementById("modaleFacture").style.display = "none"; 
}

// Initialisation au chargement de la page
document.addEventListener("DOMContentLoaded", () => {
    const recherche = document.getElementById("champRecherche");
    if (recherche) {
        recherche.addEventListener("input", afficherTableau); 
    }
    
    afficherTableau();
});