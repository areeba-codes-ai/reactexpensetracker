import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function ExpenseChart({ expenses }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: Object.keys(expenses),
        datasets: [
          {
            data: Object.values(expenses),
            backgroundColor: [
              "#FF6384", // Housing
              "#4CAF50", // Food
              "#FFCE56", // Transportation
              "#36A2EB", // Bills
              "#FF9F40", // Miscellaneous
            ],
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true, position: "top" },
          tooltip: {
            callbacks: {
              label: (tooltipItem) => `${tooltipItem.label}: ${tooltipItem.raw}`,
            },
          },
        },
      },
    });
  }, [expenses]);

  return (
    <div className="chart-container">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}