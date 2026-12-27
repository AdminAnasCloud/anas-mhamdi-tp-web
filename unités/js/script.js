
"use strict";

// 1. Objet contenant les taux de change en TND
const taux = {
    TND: 1.00,
    EUR: 3.40,
    USD: 3.10,
    GBP: 3.95,
    CAD: 2.25,
    SAR: 0.827
};

// 2. Récupération des éléments HTML
const montant = document.getElementById("montant");
const deviseDepart = document.getElementById("deviseDepart");
const deviseArrivee = document.getElementById("deviseArrivee");
const convertir = document.getElementById("convertir");
const inverser = document.getElementById("inverser");
const resultat = document.getElementById("resultat");

function calculer() {

    let valeur = montant.value;

    if (valeur === "" || isNaN(Number(valeur)) || Number(valeur) < 0) {

        alert("Veuillez entrer un montant valide !");
        return false;

    } else {

        let nombre = Number(valeur);

        let depart = deviseDepart.value;
        let arrivee = deviseArrivee.value;

        let montantTND = nombre * taux[depart];

        let resultatFinal = montantTND / taux[arrivee];

        resultatFinal = resultatFinal.toFixed(3);

        resultat.textContent = nombre + " " + depart + " = " + resultatFinal + " " + arrivee;

    }
}

function inverserDevises() {

    let temp = deviseDepart.value;

    deviseDepart.value = deviseArrivee.value;

    deviseArrivee.value = temp;

    calculer();
}


convertir.addEventListener("click", calculer);

inverser.addEventListener("click", inverserDevises);

montant.addEventListener("input", calculer);

deviseDepart.addEventListener("change", calculer);

deviseArrivee.addEventListener("change", calculer);
