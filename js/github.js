// === Интеграция с GitHub REST API ===
// Смени 'kxoni' с твоето точно потребителско име в GitHub, ако е различно
const DEFAULT_USER = 'kxoni';

const usernameInput = document.getElementById('usernameInput');
const loadReposBtn = document.getElementById('loadReposBtn');
const apiStatus = document.getElementById('apiStatus');
const reposGrid = document.getElementById('reposGrid');

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

async function fetchGitHubRepos(username) {
  if (!reposGrid || !apiStatus) return;

  reposGrid.innerHTML = '';
  apiStatus.innerHTML = `
    <div class="status-box">
      <i class="fas fa-spinner fa-spin" style="font-size: 1.75rem; margin-bottom: 0.5rem;"></i>
      <p>Зареждане на репозитории за <strong>${escapeHTML(username)}</strong>...</p>
    </div>
  `;

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Потребител "${username}" не беше намерен в GitHub.`);
      }
      throw new Error(`Грешка при връзка с GitHub API (Статус: ${response.status}).`);
    }

    const repos = await response.json();
    apiStatus.innerHTML = '';

    if (repos.length === 0) {
      apiStatus.innerHTML = `
        <div class="status-box">
          <p>Този потребител все още няма публични репозитории.</p>
        </div>
      `;
      return;
    }

    repos.forEach(repo => {
      const card = document.createElement('article');
      card.className = 'item-card';

      const description = repo.description ? escapeHTML(repo.description) : 'Няма добавено описание.';
      const language = repo.language ? escapeHTML(repo.language) : 'Друг';
      const updatedDate = new Date(repo.updated_at).toLocaleDateString('bg-BG');

      card.innerHTML = `
        <div>
          <span class="badge" style="display: inline-block; margin-bottom: 0.6rem;">${language}</span>
          <h3>${escapeHTML(repo.name)}</h3>
          <p>${description}</p>
        </div>
        <div class="card-meta">
          <span>Обновен: ${updatedDate}</span>
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="card-link">
            Отвори <i class="fas fa-external-link-alt"></i>
          </a>
        </div>
      `;

      reposGrid.appendChild(card);
    });
  } catch (error) {
    apiStatus.innerHTML = `
      <div class="error-box">
        <i class="fas fa-exclamation-circle"></i> ${escapeHTML(error.message)}
      </div>
    `;
  }
}

if (loadReposBtn && usernameInput) {
  usernameInput.value = DEFAULT_USER;

  loadReposBtn.addEventListener('click', () => {
    const user = usernameInput.value.trim();
    if (!user) {
      alert('Моля, въведете GitHub потребителско име.');
      return;
    }
    fetchGitHubRepos(user);
  });

  usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      loadReposBtn.click();
    }
  });
}

// Автоматично зареждане при отваряне на страницата
fetchGitHubRepos(DEFAULT_USER);