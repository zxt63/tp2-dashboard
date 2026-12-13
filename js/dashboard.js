const couleurs = ["#3b4cca", "#e0a526", "#1f9d8b", "#c2410c"];

new Chart(document.querySelector("#graph-inscriptions"), {
  type: "line",
  data: {
    labels: ["Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [{
      label: "Inscriptions",
      data: [32, 45, 28, 19],
      borderColor: couleurs[0],
      backgroundColor: couleurs[0],
      tension: 0.3
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

new Chart(document.querySelector("#graph-filieres"), {
  type: "doughnut",
  data: {
    labels: ["Développement", "Réseaux", "Data", "Cybersécurité"],
    datasets: [{ label: "Étudiants", data: [48, 32, 26, 18], backgroundColor: couleurs }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});
