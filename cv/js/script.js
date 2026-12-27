"use strict";

/* ---------- Mode sombre / clair (mémorisé dans localStorage) ---------- */
const boutonTheme = document.querySelector("#theme");

function appliquerTheme(sombre) {
  document.documentElement.classList.toggle("sombre", sombre);
  boutonTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
  boutonTheme.setAttribute("aria-pressed", String(sombre));
}

appliquerTheme(localStorage.getItem("theme") === "sombre");

boutonTheme.addEventListener("click", () => {
  const sombre = !document.documentElement.classList.contains("sombre");
  appliquerTheme(sombre);
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});

/* ---------- Bouton retour en haut ---------- */
const boutonHaut = document.querySelector("#haut");

window.addEventListener("scroll", () => {
  boutonHaut.hidden = window.scrollY < 300;
});

boutonHaut.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});

/* ---------- Apparition animée des compétences ---------- */
const observateur = new IntersectionObserver((entrees) => {
  for (const entree of entrees) {
    if (entree.isIntersecting) {
      entree.target.classList.remove("cachee");
      observateur.unobserve(entree.target);
    }
  }
});

for (const carte of document.querySelectorAll(".competence")) {
  carte.classList.add("cachee");
  observateur.observe(carte);
}

/* ---------- Validation du formulaire de contact ---------- */
const formulaire = document.querySelector("#formulaire");
const confirmation = document.querySelector("#confirmation");

// Chaque règle retourne un message d'erreur, ou une chaîne vide
const regles = {
  nom: (valeur) => valeur.length < 2 ? "Saisissez au moins 2 caractères." : "",
  email: (valeur) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur)
    ? ""
    : "Saisissez une adresse e-mail valide.",
  message: (valeur) => valeur.length < 10 ? "Saisissez au moins 10 caractères." : ""
};

function validerChamp(identifiant) {
  const champ = document.querySelector(`#${identifiant}`);
  const erreur = regles[identifiant](champ.value.trim());
  document.querySelector(`#erreur-${identifiant}`).textContent = erreur;
  champ.setAttribute("aria-invalid", String(erreur !== ""));
  return erreur === "";
}

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  // map vérifie tous les champs, pour afficher toutes les erreurs à la fois
  const resultats = Object.keys(regles).map(validerChamp);

  if (resultats.every(Boolean)) {
    formulaire.reset();
    confirmation.textContent = "Saisie valide (démonstration : aucun message n'est envoyé).";
  } else {
    confirmation.textContent = "";
    formulaire.querySelector('[aria-invalid="true"]').focus();
  }
});
