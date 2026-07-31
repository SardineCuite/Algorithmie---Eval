// ----------------------- Partie 1 -----------------------

console.log("Énoncé exercices n° 4 - Partie 1")

function calculerMoyenne(){
    let notes = [12, 15, 8];
    let somme = 0;
    let moyenne;
    for(let i = 1 ; i <= notes.length ; i++){
        somme += notes[i];
    }
    moyenne = somme / notes.length;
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

function calculerPrixTTC(prixHT, prixTVA)
{
    return (prixHT * prixTVA) + prixHT;
    
}
    console.log("Le prix TTC est de : ",calculerPrixTTC(400,0.2), "€");

    // Avec un prix HT de 400€ est une TVA de 20%, on obtient le prix TTC de 480 €.


// ----------------------- Partie 3 -----------------------
