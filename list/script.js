let taches = JSON.parse(localStorage.getItem("taches")) || [];

let filtreActuel = "toutes";
const formulaire = document.getElementById("formulaire-tache");
const champTache = document.getElementById("champ-tache");
const listeTaches = document.getElementById("liste-taches");
const nombreTaches = document.getElementById("nombre-taches");
const messageVide = document.getElementById("message-vide");
const boutonsFiltres = document.querySelectorAll(".filtre");

formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const nom = champTache.value.trim();

    if (nom === "") {
        alert("Veuillez saisir une tâche.");
        return;
    }

    const nouvelleTache = {
        nom: nom,
        terminee: false
    };

    taches.push(nouvelleTache);
    champTache.value = "";

    sauvegarderTaches();
    afficherTaches();
});

boutonsFiltres.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        filtreActuel = bouton.dataset.filtre;

        boutonsFiltres.forEach(function (element) {
            element.classList.remove("actif");
        });

        bouton.classList.add("actif");
        afficherTaches();
    });
});

listeTaches.addEventListener("click", function (evenement) {
    const bouton = evenement.target.closest("button");

    if (bouton === null) {
        return;
    }

    const index = Number(bouton.dataset.index);
    const action = bouton.dataset.action;

    if (action === "terminer") {
        taches[index].terminee = !taches[index].terminee;
    }

    if (action === "modifier") {
        const nouveauNom = prompt("Modifier la tâche :", taches[index].nom);

        if (nouveauNom === null || nouveauNom.trim() === "") {
            return;
        }

        taches[index].nom = nouveauNom.trim();
    }

    if (action === "supprimer") {
        taches.splice(index, 1);
    }

    sauvegarderTaches();
    afficherTaches();
});

function afficherTaches() {
    listeTaches.innerHTML = "";

    for (let i = 0; i < taches.length; i++) {
        if (filtreActuel === "actives" && taches[i].terminee) {
            continue;
        }

        if (filtreActuel === "terminees" && !taches[i].terminee) {
            continue;
        }

        const elementTache = document.createElement("li");
        elementTache.className = "tache";

        const nomTache = document.createElement("span");
        nomTache.className = "nom-tache";

        if (taches[i].terminee) {
            nomTache.classList.add("terminee");
        }

        nomTache.textContent = taches[i].nom;

        const boutonTerminer = document.createElement("button");
        boutonTerminer.type = "button";
        boutonTerminer.textContent = taches[i].terminee ? "Réactiver" : "Terminer";
        boutonTerminer.dataset.action = "terminer";
        boutonTerminer.dataset.index = i;

        const boutonModifier = document.createElement("button");
        boutonModifier.type = "button";
        boutonModifier.textContent = "Modifier";
        boutonModifier.dataset.action = "modifier";
        boutonModifier.dataset.index = i;

        const boutonSupprimer = document.createElement("button");
        boutonSupprimer.type = "button";
        boutonSupprimer.textContent = "Supprimer";
        boutonSupprimer.className = "bouton-supprimer";
        boutonSupprimer.dataset.action = "supprimer";
        boutonSupprimer.dataset.index = i;

        elementTache.appendChild(nomTache);
        elementTache.appendChild(boutonTerminer);
        elementTache.appendChild(boutonModifier);
        elementTache.appendChild(boutonSupprimer);

        listeTaches.appendChild(elementTache);
    }

    compterTaches();

    messageVide.hidden = listeTaches.children.length > 0;
}

function compterTaches() {
    let total = 0;

    for (let i = 0; i < taches.length; i++) {
        if (!taches[i].terminee) {
            total++;
        }
    }

    nombreTaches.textContent = "Tâches restantes : " + total;
}

function sauvegarderTaches() {
    localStorage.setItem("taches", JSON.stringify(taches));
}

afficherTaches();
