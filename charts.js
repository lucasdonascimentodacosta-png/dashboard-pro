new Chart(document.getElementById("graficoLinha"), {
  type: "line",
  data: {
    labels: ["Seg", "Ter", "Qua", "Qui", "Sex"],
    datasets: [{
      label: "Acessos",
      data: [10, 30, 50, 20, 40],
      borderColor: "#38bdf8"
    }]
  }
});
