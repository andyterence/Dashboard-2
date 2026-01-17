// Revenue Bar Chart
const revenueCtx = document.getElementById("revenueChart").getContext("2d");
new Chart(revenueCtx, {
  type: "bar",
  data: {
    labels: [
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
    ],
    datasets: [
      {
        label: "Last 6 days",
        data: [500, 380, 420, 350, 550, 620, 520, 400, 380, 340, 500, 600],
        backgroundColor: "#5A67BA",
        barThickness: 8,
      },
      {
        label: "Last Week",
        data: [480, 450, 400, 480, 350, 250, 480, 450, 280, 460, 350, 260],
        backgroundColor: "#E5E7EB",
        barThickness: 8,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        align: "start",
        labels: {
          boxWidth: 12,
          padding: 15,
          font: { size: 12 },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
      },
      y: {
        display: false,
        beginAtZero: true,
      },
    },
  },
});

// Order Time Doughnut Chart
const timeCtx = document.getElementById("timeChart").getContext("2d");
new Chart(timeCtx, {
  type: "doughnut",
  data: {
    labels: ["Afternoon", "Evening", "Morning"],
    datasets: [
      {
        data: [40, 32, 28],
        backgroundColor: ["#5A67BA", "#8B7FC8", "#C7B8EA"],
        borderWidth: 0,
        cutout: "70%",
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        align: "start",
        labels: {
          boxWidth: 12,
          padding: 10,
          font: { size: 11 },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return context.label + ": " + context.parsed + "%";
          },
        },
      },
    },
  },
});

// Your Rating Bubble Chart
const ratingCtx = document.getElementById("ratingChart").getContext("2d");
new Chart(ratingCtx, {
  type: "bubble",
  data: {
    datasets: [
      {
        label: "Food Taste",
        data: [{ x: 50, y: 50, r: 80 }],
        backgroundColor: "#FFA940",
        borderWidth: 0,
      },
      {
        label: "Hygiene",
        data: [{ x: 20, y: 20, r: 50 }],
        backgroundColor: "#7B68EE",
        borderWidth: 0,
      },
      {
        label: "Packaging",
        data: [{ x: 25, y: 75, r: 55 }],
        backgroundColor: "#40C9E7",
        borderWidth: 0,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        align: "start",
        labels: {
          boxWidth: 12,
          padding: 10,
          font: { size: 11 },
          usePointStyle: true,
          pointStyle: "circle",
          generateLabels: function (chart) {
            return chart.data.datasets.map((dataset, i) => ({
              text:
                dataset.label +
                " " +
                (i === 0 ? "85%" : i === 1 ? "85%" : "92%"),
              fillStyle: dataset.backgroundColor,
              hidden: false,
              index: i,
            }));
          },
        },
      },
      tooltip: { enabled: false },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  },
});

// Order Line Chart
const orderCtx = document.getElementById("orderChart").getContext("2d");
new Chart(orderCtx, {
  type: "line",
  data: {
    labels: ["01", "02", "03", "04", "05", "06"],
    datasets: [
      {
        label: "Last 6 days",
        data: [420, 380, 350, 460, 440, 520],
        borderColor: "#5A67BA",
        backgroundColor: "transparent",
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 0,
      },
      {
        label: "Last Week",
        data: [380, 420, 390, 410, 380, 400],
        borderColor: "#E5E7EB",
        backgroundColor: "transparent",
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 0,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        align: "start",
        labels: {
          boxWidth: 12,
          padding: 15,
          font: { size: 12 },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
      },
      y: {
        display: false,
        beginAtZero: true,
      },
    },
  },
});
