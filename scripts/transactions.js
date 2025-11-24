import { saveTransaction, getTransactions } from './storage.js';
import { updateCharts } from './charts.js';
import { renderGoals } from './goals.js';

export function renderTransactions(transactions) {
  const container = document.getElementById('transaction-list');
  container.innerHTML = '';
  transactions.forEach(t => {
    const item = document.createElement('div');
    item.className = 'transaction-item';
    item.innerHTML = `
      <span>${t.date} - ${t.category}</span>
      <span class="${t.type === 'income' ? 'green' : 'red'}">$${t.amount}</span>
    `;
    container.appendChild(item);
  });
}

document.getElementById('transaction-form').addEventListener('submit', e => {
  e.preventDefault();
  const transaction = {
    type: document.getElementById('type').value,
    category: document.getElementById('category').value,
    amount: parseFloat(document.getElementById('amount').value),
    date: document.getElementById('date').value
  };
  saveTransaction(transaction);
  document.getElementById('modal-overlay').classList.add('hidden');
  renderTransactions(getTransactions());
  updateCharts();
  renderGoals();
});
