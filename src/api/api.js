const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';
const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
const LIMIT = 15;

export async function loadData() {
  const [todosRes, usersRes] = await Promise.all([
    fetch(TODOS_URL),
    fetch(USERS_URL),
  ]);

  if (!todosRes.ok || !usersRes.ok) {
    throw new Error('Не удалось загрузить данные с сервера.');
  }

  const todos = await todosRes.json();
  const users = await usersRes.json();

  return {
    todos: todos.slice(0, LIMIT),
    users,
  };
}
