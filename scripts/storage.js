// Local storage management for transactions and goals

export function getTransactions() {
  return JSON.parse(localStorage.getItem('transactions') || '[]');
}

export function saveTransaction(t) {
  const data = getTransactions();
  data.push(t);
  localStorage.setItem('transactions', JSON.stringify(data));
}

export function getGoals() {
  return JSON.parse(localStorage.getItem('goals') || '[]');
}
