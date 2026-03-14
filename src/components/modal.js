function getStatusText(completed) {
  return completed ? 'Выполнена' : 'Не выполнена';
}

export function openModal(modal, todo, user) {
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');

  modal.innerHTML = `
    <div class="modal__overlay" data-close="true"></div>
    <div class="modal__content" role="dialog" aria-modal="true" aria-labelledby="taskModalTitle">

      <button class="modal__close" id="closeModal" data-close="true" aria-label="Закрыть окно">×</button>

      <div class="modal__top">
        <div>
          <p class="modal__label">Детали задачи</p>
          <h2 id="taskModalTitle" class="modal__title">${todo.title}</h2>
        </div>
      </div>

      <div class="modal__section">
        <div class="meta-row">
          <span>id</span>
          <strong>${todo.id}</strong>
        </div>
        <div class="meta-row">
          <span>Статус</span>
          <strong>${getStatusText(todo.completed)}</strong>
        </div>
        <div class="meta-row">
          <span>userId</span>
          <strong>${todo.userId}</strong>
        </div>
      </div>

      <div class="user-card">
        <p class="user-card__label">Пользователь</p>
        <h3 class="user-card__title">${user ? user.name : 'Неизвестный пользователь'}</h3>
        <p class="user-card__email">
          ${
            user
              ? `<a href="mailto:${user.email}">${user.email}</a>`
              : 'Email недоступен'
          }
        </p>
      </div>

    </div>
  `;
}

export function closeModal(modal) {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = '';
}
