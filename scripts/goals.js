import { getGoals } from './storage.js';

export function loadGoals() {
  renderGoals();
}

export function renderGoals() {
  const goals = getGoals();
  const container = document.getElementById('goal-list');
  const summary = document.getElementById('goals-summary');
  container.innerHTML = '';
  summary.innerHTML = '';

  goals.forEach(goal => {
    const percent = Math.min((goal.current / goal.target) * 100, 100);
    const card = document.createElement('div');
    card.className = 'goal-item';
    card.innerHTML = `
      <strong>${goal.name}</strong>
      <div class="progress-bar">
        <div class="progress" style="width:${percent}%;"></div>
      </div>
      <p>${goal.current} / ${goal.target}</p>
    `;
    container.appendChild(card);

    const mini = document.createElement('p');
    mini.textContent = `${goal.name}: ${percent.toFixed(1)}%`;
    summary.appendChild(mini);
  });
}
