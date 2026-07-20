// 1. VARIABLES GLOBALES & STOCKAGE
const CLE_STOCKAGE = 'invo';
const chargeur = document.getElementById("chargeurSmash");
let indexSelectionne = null;

// Chargement ultra-simple depuis le LocalStorage ou données par défaut
let factures = JSON.parse(localStorage.getItem(CLE_STOCKAGE)) || [
    { id: "FAC-001", date: "07/03/2026", fournisseur: "Sonas", montant: "144.000" },
    { id: "FAC-002", date: "03/03/2026", fournisseur: "Voiture SARL", montant: "539.000" }
];

// Fonction courte pour sauvegarder
const sauvegarder = () => localStorage.setItem(CLE_STOCKAGE, JSON.stringify(factures));

// 2. AFFICHAGE DU TABLEAU & RECHERCHE
function générerTableau() {
    const tableau = document.getElementById("tableauFactures");
    const texteRecherche = document.getElementById("champRecherche").value.toLowerCase();

    if (!tableau) return;

    // RECHERCHE ULTRA-SIMPLE : on garde si le fournisseur contient le texte tapé
    const facturesFiltrees = factures.filter(facture => 
        (facture.fournisseur || "Inconnu").toLowerCase().startsWith(texteRecherche)
    );

    // Génération du HTML propre (on utilise indexOf pour toujours retrouver le bon ID de facture)
    tableau.innerHTML = facturesFiltrees.map(facture => {
        const vraiIndex = factures.indexOf(facture);
        return `
            <tr style="cursor: pointer;">
                <td onclick="ouvrirModal(${vraiIndex})">${facture.date}</td>
                <td onclick="ouvrirModal(${vraiIndex})" style="font-weight: 800;">${facture.fournisseur || "Inconnu"}</td>
                <td onclick="ouvrirModal(${vraiIndex})">${facture.montant} FC</td>
                <td>
                    <i class="fas fa-trash-alt" onclick="event.stopPropagation(); supprimerFacture(${vraiIndex})" style="color: red;"></i>
                </td>
            </tr>
        `;
    }).join('');
}

// 3. GESTION DE LA MODALE
function ouvrirModal(index) {
    indexSelectionne = index;
    const facture = factures[index];
    if (!facture) return;

    // Remplissage direct de la modale
    document.getElementById("detailsModal").innerHTML = `
        <strong>ID :</strong> ${facture.id}<br>
        <strong>Fournisseur :</strong> ${facture.fournisseur}<br>
        <strong>Montant :</strong> ${facture.montant} FC<br>
        <strong>Date :</strong> ${facture.date}
    `;
    
    document.getElementById("modalFacture").style.display = "flex";
}

function fermerModal() { 
    document.getElementById("modalFacture").style.display = "none"; 
}

// 4. ACTIONS (Ajouter, Modifier, Supprimer)
function ajouterFacture() {
    const fournisseur = prompt("Nom du fournisseur :");
    if (!fournisseur) return;

    const montant = prompt("Montant (FC) :");
    if (!montant) return;

    factures.push({
        id: "FAC-" + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleDateString('fr-FR'),
        fournisseur: fournisseur,
        montant: montant
    });

    sauvegarder();
    générerTableau();
}

function modifierFacture() {
    if (indexSelectionne === null) return;
    const facture = factures[indexSelectionne];
    
    const nouveauNom = prompt("Nouveau nom :", facture.fournisseur);
    const nouveauMontant = prompt("Nouveau montant :", facture.montant);
    
    if (nouveauNom && nouveauMontant) {
        facture.fournisseur = nouveauNom;
        facture.montant = nouveauMontant;
        
        sauvegarder();
        générerTableau();
        fermerModal();
    }
}
function supprimerFacture(indexDepuisTableau = null) {
    // Si on supprime depuis la ligne (bouton poubelle) ou depuis la modale
    const index = indexDepuisTableau !== null ? indexDepuisTableau : indexSelectionne;

    if (index !== null && factures[index]) {
        if (confirm(`Supprimer la facture de ${factures[index].fournisseur} ?`)) {
            factures.splice(index, 1);
            sauvegarder();
            générerTableau();
            fermerModal();
            indexSelectionne = null; // Réinitialise la sélection
        }
    }
}
// IMPRESSION & NAVIGATION
function imprimerFacture() {
    if (indexSelectionne === null) return;
    const f = factures[indexSelectionne];
    
    // On injecte les données dans la vue invisible pour l'impression
    document.getElementById("impressionFournisseur").innerText = f.fournisseur;
    document.getElementById("impressionDate").innerText = f.date;
    document.getElementById("impressionMontant").innerText = f.montant + " FC";
    document.getElementById("impressionTotal").innerText = f.montant + " FC";
    document.getElementById("impressionID").innerText = f.id;
    
    window.print();
}
function naviguerVers(url) {
    if (chargeur) {
        chargeur.classList.add("actif");
        setTimeout(() => { window.location.href = url; }, 1000);
    } else {
        window.location.href = url;
    }
}
//  INITIALISATION
document.addEventListener("DOMContentLoaded", () => {
    // Écoute de la barre de recherche
    const champRecherche = document.getElementById("champRecherche");
    if (champRecherche) champRecherche.addEventListener("input", générerTableau);
    
    générerTableau();
});