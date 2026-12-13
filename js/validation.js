// Fonction unique, réutilisée par les deux formulaires
function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

// Règles : chacune renvoie un message d'erreur, ou "" si le champ est valide
const regles = {
  nom: (c) => (c.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères"),
  email: (c) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value.trim()) ? "" : "Adresse e-mail invalide"),
  password: (c) => (c.value.length >= 8 && /\d/.test(c.value) ? "" : "8 caractères minimum, dont un chiffre"),
  confirmation: (c) =>
    c.value === document.querySelector("#password").value ? "" : "Les mots de passe ne correspondent pas",
};

// Sur la page de connexion, on vérifie seulement que le mot de passe est saisi
const reglesConnexion = {
  email: regles.email,
  password: (c) => (c.value === "" ? "Saisissez votre mot de passe" : ""),
};

function brancher(formulaire, reglesForm) {
  formulaire.addEventListener("submit", (e) => {
    e.preventDefault();
    let valide = true;
    for (const id of Object.keys(reglesForm)) {
      const champ = formulaire.querySelector(`#${id}`);
      if (!verifier(champ, reglesForm[id](champ))) valide = false;
    }
    if (valide) window.location.href = "dashboard.html";
  });

  // Bonus : validation en direct quand on quitte un champ
  formulaire.addEventListener("focusout", (e) => {
    const regle = reglesForm[e.target.id];
    if (regle) verifier(e.target, regle(e.target));
  });
}

const connexion = document.querySelector("#connexion");
const inscription = document.querySelector("#inscription");
if (connexion) brancher(connexion, reglesConnexion);
if (inscription) brancher(inscription, regles);
