let goals = JSON.parse(localStorage.getItem('inforce_portfolio_goals')) || [
  { id: '1', text: 'Разделяне на HTML, CSS и JavaScript в отделни файлове', completed: true },
  { id: '2', text: 'Създаване на допълнителни страници и навигация', completed: false },
  { id: '3', text: 'Интеграция на външно REST API и обработка на данни', completed: false }
];

let currentFilter = 'all';

const goalInput = document.getElementById('goalInput');
const addGoalBtn = document.getElementById('addGoalBtn');
const goalsList = document.getElementById('goalsList');
const filterBtns = document.querySelectorAll('.filter-btn');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

function saveGoals() {
  localStorage.setItem('inforce_portfolio_goals', JSON.stringify(goals));
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function updateProgress() {
  const total = goals.length;
  const completed = goals.filter(g => g.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  if (progressBar) progressBar.style.width = `${percentage}%`;
  if (progressText) progressText.textContent = `${percentage}%`;
}

function renderGoals() {
  if (!goalsList) return;
  goalsList.innerHTML = '';

  let filteredGoals = goals;
  if (currentFilter === 'active') {
    filteredGoals = goals.filter(g => !g.completed);
  } else if (currentFilter === 'completed') {
    filteredGoals = goals.filter(g => g.completed);
  }

  if (filteredGoals.length === 0) {
    goalsList.innerHTML = `
      <div class="status-box">
        <i class="fas fa-clipboard-list" style="font-size: 2rem; margin-bottom: 0.5rem;"></i>
        <p>Няма намерени цели в тази категория.</p>
      </div>
    `;
    updateProgress();
    return;
  }

  filteredGoals.forEach(goal => {
    const item = document.createElement('div');
    item.className = `goal-item ${goal.completed ? 'completed' : ''}`;

    item.innerHTML = `
      <div class="goal-left" onclick="toggleGoal('${goal.id}')">
        <div class="checkbox-box">
          ${goal.completed ? '<i class="fas fa-check"></i>' : ''}
        </div>
        <span class="goal-text">${escapeHTML(goal.text)}</span>
      </div>
      <button class="delete-btn" onclick="deleteGoal('${goal.id}')" title="Изтрий целта">
        <i class="fas fa-trash-alt"></i>
      </button>
    `;

    goalsList.appendChild(item);
  });

  updateProgress();
}

function addGoal() {
  if (!goalInput) return;
  const text = goalInput.value.trim();

  if (!text) {
    alert('Моля, въведете текст за целта.');
    return;
  }

  if (text.length < 3) {
    alert('Целта трябва да съдържа поне 3 символа.');
    return;
  }

  if (goals.some(g => g.text.toLowerCase() === text.toLowerCase())) {
    alert('Тази цел вече съществува в списъка.');
    return;
  }

  const newGoal = {
    id: Date.now().toString(),
    text: text,
    completed: false
  };

  goals.push(newGoal);
  saveGoals();
  renderGoals();
  goalInput.value = '';
}

function toggleGoal(id) {
  const goal = goals.find(g => g.id === id);
  if (goal) {
    goal.completed = !goal.completed;
    saveGoals();
    renderGoals();
  }
}

function deleteGoal(id) {
  if (confirm('Сигурни ли сте, че искате да изтриете тази цел?')) {
    goals = goals.filter(g => g.id !== id);
    saveGoals();
    renderGoals();
  }
}

if (addGoalBtn) {
  addGoalBtn.addEventListener('click', addGoal);
}

if (goalInput) {
  goalInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addGoal();
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    filterBtns.forEach(b => b.classList.remove('active'));
    const target = e.currentTarget;
    target.classList.add('active');
    currentFilter = target.dataset.filter;
    renderGoals();
  });
});

renderGoals();