// Renders income vs expenses and category charts using Chart.js

import { getTransactions } from './storage.js';

let spendingChart;

export function updateCharts() {
  const transactions = getTransactions();
  const income = transactions.filter(t => t.type === 'income').reduce((a,b) => a + b.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((a,b) => a + b.amount, 0);
  const categories = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    categories[t.category] = (categories[t.category] || 0) + t.amount;
  });

  document.getElementById('total-income').textContent = `$${income}`;
  document.getElementById('total-expense').textContent = `$${expense}`;
  document.getElementById('net-balance').textContent = `$${(income - expense).toFixed(2)}`;

  if (spendingChart) spendingChart.destroy();

  const ctx = document.getElementById('spending-chart');
  spendingChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: Object.keys(categories),
      datasets: [{
        data: Object.values(categories),
        backgroundColor: ['#ff6384', '#36a2eb', '#ffcd56', '#4bc0c0', '#9966ff']
      }]
    }
  });
}
