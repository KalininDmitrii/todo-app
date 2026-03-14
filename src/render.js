import { renderTaskList } from './components/taskList.js';
import { state } from './state/store.js';

function getFilteredTodos() {
  let todos = [...state.todos];

  if (state.search) {
    const query = state.search.toLowerCase();
    todos = todos.filter((todo) => todo.title.toLowerCase().includes(query));
  }

  if (state.status === 'completed') {
    todos = todos.filter((todo) => todo.completed);
  }

  if (state.status === 'pending') {
    todos = todos.filter((todo) => !todo.completed);
  }

  return todos;
}

function renderLoading(element) {
  element.innerHTML = `
    <section class="state state--loading">
      <div class="loader" aria-hidden="true"></div>
      <h2>Загрузка задач</h2>
      <p>Подготавливаем список.</p>
    </section>
  `;
}

function renderError(element, message) {
  element.innerHTML = `
    <section class="state state--error">
      <h2>Ошибка загрузки</h2>
      <p>${message}</p>
    </section>
  `;
}

function renderFeedback(element, count) {
  element.innerHTML = `
    <div class="feedback__content">
      <span class="feedback__chip">Задач загружено: ${count}</span>
      <span class="feedback__hint">Клик по карточке открывает подробную информацию.</span>
    </div>
  `;
}

export function render() {
  const list = document.getElementById('taskList');
  const feedback = document.getElementById('feedback');

  if (state.loading) {
    feedback.innerHTML = '';
    renderLoading(list);
    return;
  }

  if (state.error) {
    feedback.innerHTML = '';
    renderError(list, state.error);
    return;
  }

  const filteredTodos = getFilteredTodos();
  renderFeedback(feedback, filteredTodos.length);
  renderTaskList(list, filteredTodos, state.selectedId);
}
