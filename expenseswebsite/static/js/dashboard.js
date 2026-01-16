/* globals Chart:false */

document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById("myChart");
  if (!ctx) return;

  new Chart(ctx, {
    type: "line",
    data: {
      labels: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      datasets: [
        {
          label: "Expenses",
          data: [0, 10, 5, 2, 20, 30, 45],
          borderColor: "#0d6efd",
          tension: 0.3,
        },
      ],
    },
    options: {
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });
});
