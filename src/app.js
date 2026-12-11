const express = require('express');
const store = require('./store');
const { version } = require('../package.json');

const app = express();
app.use(express.json());

// Health check: util para verificar el despliegue
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', version });
});

app.get('/tasks', (_req, res) => {
  res.json(store.getAll());
});

app.get('/tasks/:id', (req, res) => {
  const task = store.getById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

  res.json(task);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body ?? {};
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'El campo "title" es obligatorio' });
  }

  res.status(201).json(store.create(title.trim()));
});

app.patch('/tasks/:id', (req, res) => {
  const { done } = req.body ?? {};
  if (typeof done !== 'boolean') {
    return res.status(400).json({ error: 'El campo "done" debe ser booleano' });
  }

  const task = store.update(Number(req.params.id), { done });
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const deleted = store.remove(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: 'Tarea no encontrada' });

  res.status(204).send();
});

// Rutas inexistentes
app.use((_req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido' });
  }

  console.error(err);

  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;