// Almacenamiento en memoria. Se reinicia cada vez que arranca el proceso.
let tasks = [];
let nextId = 1;

function getAll() {
  return tasks;
}

function getById(id) {
  return tasks.find((t) => t.id === id);
}

function create(title) {
  const task = { id: nextId++, title, done: false };

  tasks.push(task);

  return task;
}

function update(id, changes) {
  const task = getById(id);
  if (!task) return null;
  Object.assign(task, changes);
  return task;
}

function remove(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;


  tasks.splice(index, 1);

  return true;
}

// Solo para tests: deja el almacen vacio
function reset() {
  tasks = [];
  nextId = 1;
}

module.exports = { getAll, getById, create, update, remove, reset };