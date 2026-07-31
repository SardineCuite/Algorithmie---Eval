// ----------------------- Partie 1 -----------------------

console.log("Énoncé exercices n° 4 - Partie 1")

function calculerMoyenne(){
    let notes = [12, 15, 8];
    let somme = 0;
    for(let i = 0 ; i < notes.length ; i++){
        somme += notes[i];
    }
    let moyenne = somme / notes.length;
    console.log(moyenne);
}

calculerMoyenne();


console.log("Énoncé exercices n° 5 - Partie 1")

function estPair(nombre){
    if( nombre%2 == 0 ){
        return true
    }else{
        return false
    }
}

// ----------------------- Partie 2 -----------------------

console.log("Énoncé exercices n° 1 - Partie 2")

function tab10(){
    let tab = [3,15,7,22,9,18,4,12];
    for (let i = 0 ; i < tab.length ; i++){
        if (tab[i] > 10){
        console.log(tab[i]);
    } 
    }
}

tab10();


console.log("Énoncé exercices n° 2 - Partie 2")

function calculerPrixTTC(prixHT, prixTVA){
    return (prixHT * prixTVA) + prixHT;
    
}
    console.log("Le prix TTC est de : ",calculerPrixTTC(400,0.2), "€");

    // Avec un prix HT de 400€ est une TVA de 20%, on obtient le prix TTC de 480 €.


// ----------------------- Partie 3 -----------------------


console.log("Énoncé exercices n° 1 - Partie 3")

let livres = [["1984","Orwell",1949,true],["Le Seigneur des Anneaux","Tolkien",1954,false],[ "Harry Potter","Rowling",1997,true],["Fondation","Asimov",1951,true]];


console.log("Énoncé exercices n° 2 - Partie 3")

function afficherLivres(){
    for (let i = 0; i < 4; i++){
        titre = livres[i][0];
        auteur = livres[i][1];
        date = livres[i][2];
        statut = livres[i][3];

        if(livres[i][3] == true){
            statut ="disponible";
        } else {
            statut="emprunté";
        }

        console.log((i+1) + " . " + titre + ", par " + auteur + " (" + date + ") " + " - " + statut);
    }
}

afficherLivres();

// ----------------------- Partie 3 - Non terminée -----------------------

console.log("Énoncé exercices n° 3 - Partie 3 (Non terminée)")

function rechercherLivre(){
    for (let i = 0 ; i < livres.length; i++){
    if(titre == livres[i][0]){
        console.log("Recherche du livre :" + titre);
    } else {
        console.log("Livre non disponible");
    }
    }
    
}

rechercherLivre("3");

console.log("Énoncé exercices n° 4 - Partie 3")

function emprunterLivre(){

}
