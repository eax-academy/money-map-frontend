// Main app logic: initialization and UI interactions

import { renderTransactions } from './transactions.js';
import { updateCharts } from './charts.js';
import { loadGoals } from './goals.js';
import { getTransactions } from './storage.js';

document.addEventListener('DOMContentLoaded', () => {
  renderTransactions(getTransactions());
  updateCharts();
  loadGoals();

  document.getElementById('btn-add').addEventListener('click', () => {
    document.getElementById('modal-overlay').classList.remove('hidden');
  });

  document.getElementById('btn-cancel').addEventListener('click', () => {
    document.getElementById('modal-overlay').classList.add('hidden');
  });
});
