export function renderFilters(container) {
  container.innerHTML = `
    <div class="filters">
      <label class="filters__field">
        <span>Поиск по названию</span>
        <input id="search" type="search" placeholder="Введите название задачи" autocomplete="off">
      </label>

      <label class="filters__field filters__field--small">
        <span>Статус</span>
        <select id="status">
          <option value="all">Все</option>
          <option value="completed">Выполненные</option>
          <option value="pending">Невыполненные</option>
        </select>
      </label>
    </div>
  `;
}
