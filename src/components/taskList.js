import { taskItem } from './taskItem.js';

export function renderTaskList(element, todos, selectedId) {
  if (!todos.length) {
    element.innerHTML = `
      <section class="state state--empty">
        <h2>Ничего не найдено</h2>
        <p>Попробуйте изменить строку поиска или фильтр по статусу.</p>
      </section>
    `;
    return;
  }
  element.innerHTML = todos.map((todo) => taskItem(todo, selectedId)).join('');
}
