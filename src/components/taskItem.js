function getStatusText(completed) {
  return completed ? 'Выполнена' : 'Не выполнена';
}

function getStatusClass(completed) {
  return completed ? 'status status--done' : 'status status--pending';
}

export function taskItem(todo, selectedId) {
  const isActive = selectedId === todo.id;

  return `
    <article
      class="card ${isActive ? 'card--active' : ''}"
      data-id="${todo.id}"
      tabindex="0"
      aria-label="Открыть задачу ${todo.title}"
      aria-pressed="${isActive}"
    >
      <div class="card__top">
        <span class="${getStatusClass(todo.completed)}">${getStatusText(todo.completed)}</span>
        <span class="card__id">#${todo.id}</span>
      </div>

      <h2 class="card__title">${todo.title}</h2>

      <div class="card__meta">
        <div class="meta-row">
          <span>userId</span>
          <strong>${todo.userId}</strong>
        </div>
      </div>

    </article>
  `;
}
