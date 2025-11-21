const tasks = [
  { id: 1, title: 'Mettre à jour le README', completed: false },
  { id: 2, title: 'Corriger le bug du formulaire', completed: true },
  { id: 3, title: 'Revoir les PRs en attente', completed: false },
  { id: 4, title: 'Nettoyer le CSS', completed: true }
];

const tasksListEl = document.querySelector('#tasks-list');
const emptyStateEl = document.querySelector('#empty-state');

const filters = {
  all:   { fn: () => true,              msg: 'Aucune tâche à afficher.' },
  active:{ fn: t => !t.completed,       msg: 'Aucune tâche en cours.' },
  completed:{ fn: t => t.completed,     msg: 'Aucune tâche terminée.' }
};

let currentFilter = 'all';

function render() {
  const { fn, msg } = filters[currentFilter];
  const filtered = tasks.filter(fn);

  tasksListEl.innerHTML = '';

  if (!filtered.length) {
    emptyStateEl.textContent = msg;
    emptyStateEl.style.display = 'block';
    return;
  }

  emptyStateEl.style.display = 'none';

  filtered.forEach(t => {
    const li = document.createElement('li');
    li.className = 'task-item' + (t.completed ? ' task-completed' : '');
    li.textContent = t.title;
    tasksListEl.appendChild(li);
  });
}

document.querySelector('#filter-all-btn').addEventListener('click', () => {
  currentFilter = 'all';
  render();
});

document.querySelector('#filter-active-btn').addEventListener('click', () => {
  currentFilter = 'active';
  render();
});

document.querySelector('#filter-completed-btn').addEventListener('click', () => {
  currentFilter = 'completed';
  render();
});

render();
