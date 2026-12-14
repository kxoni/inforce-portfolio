// === Данни и логика за страницата с проекти ===
const defaultProjects = [
  {
    id: '1',
    title: 'Интерактивно Портфолио v2',
    tech: 'JavaScript',
    description: 'Многостраничен уебсайт с разделени HTML, CSS и JS файлове, тъмна/светла тема, LocalStorage и GitHub REST API интеграция.',
    status: 'Завършен'
  },
  {
    id: '2',
    title: 'Конзолна система за управление на задачи (OOP)',
    tech: 'C#',
    description: 'C# приложение, демонстриращо класове, наследяване, капсулация и работа с колекции (List, Dictionary).',
    status: 'Завършен'
  },
  {
    id: '3',
    title: 'Калкулатор и конвертор на мерни единици',
    tech: 'JavaScript',
    description: 'Интерактивен уеб инструмент с валидация на входни данни и динамично обновяване на DOM дървото.',
    status: 'Завършен'
  },
  {
    id: '4',
    title: 'Адаптивен Landing Page шаблон',
    tech: 'HTML/CSS',
    description: 'Модерен responsive дизайн, изграден с чист CSS Flexbox, CSS Grid и CSS променливи без външни библиотеки.',
    status: 'Завършен'
  },
  {
    id: '5',
    title: 'Банков акаунт симулатор',
    tech: 'C#',
    description: 'Обектно-ориентиран модел за депозити, тегления, история на транзакциите и обработка на изключения.',
    status: 'В разработка'
  }
];

let projectsData = JSON.parse(localStorage.getItem('inforce_portfolio_projects')) || defaultProjects;
let selectedTech = 'all';

const projectsGrid = document.getElementById('projectsGrid');
const projectSearch = document.getElementById('projectSearch');
const techButtons = document.querySelectorAll('.filter-btn');
const projectTitleInput = document.getElementById('projectTitleInput');
const projectTechSelect = document.getElementById('projectTechSelect');
const projectDescInput = document.getElementById('projectDescInput');
const addProjectBtn = document.getElementById('addProjectBtn');

function saveProjects() {
  localStorage.setItem('inforce_portfolio_projects', JSON.stringify(projectsData));
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderProjects() {
  if (!projectsGrid) return;

  const searchTerm = projectSearch ? projectSearch.value.trim().toLowerCase() : '';

  const filtered = projectsData.filter(project => {
    const matchesTech = selectedTech === 'all' || project.tech === selectedTech;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm);
    return matchesTech && matchesSearch;
  });

  projectsGrid.innerHTML = '';

  if (filtered.length === 0) {
    projectsGrid.innerHTML = `
      <div class="status-box" style="grid-column: 1 / -1;">
        <p>Няма намерени проекти по зададените критерии.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(project => {
    const card = document.createElement('article');
    card.className = 'item-card';

    card.innerHTML = `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem;">
          <span class="badge">${escapeHTML(project.tech)}</span>
          <button class="delete-btn" onclick="deleteProject('${project.id}')" title="Изтрий проект">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
      </div>
      <div class="card-meta">
        <span>Статус: <strong>${escapeHTML(project.status)}</strong></span>
      </div>
    `;

    projectsGrid.appendChild(card);
  });
}

function addProject() {
  const title = projectTitleInput ? projectTitleInput.value.trim() : '';
  const tech = projectTechSelect ? projectTechSelect.value : 'JavaScript';
  const desc = projectDescInput ? projectDescInput.value.trim() : '';

  if (title.length < 2) {
    alert('Моля, въведете име на проекта (поне 2 символа).');
    return;
  }

  if (desc.length < 5) {
    alert('Моля, въведете кратко описание (поне 5 символа).');
    return;
  }

  const newProject = {
    id: Date.now().toString(),
    title: title,
    tech: tech,
    description: desc,
    status: 'Нов'
  };

  projectsData.unshift(newProject);
  saveProjects();
  renderProjects();

  projectTitleInput.value = '';
  projectDescInput.value = '';
}

function deleteProject(id) {
  if (confirm('Сигурни ли сте, че искате да изтриете този проект?')) {
    projectsData = projectsData.filter(p => p.id !== id);
    saveProjects();
    renderProjects();
  }
}

if (addProjectBtn) {
  addProjectBtn.addEventListener('click', addProject);
}

techButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    techButtons.forEach(b => b.classList.remove('active'));
    const target = e.currentTarget;
    target.classList.add('active');
    selectedTech = target.dataset.tech;
    renderProjects();
  });
});

if (projectSearch) {
  projectSearch.addEventListener('input', renderProjects);
}

renderProjects();