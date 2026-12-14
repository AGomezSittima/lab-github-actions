const request = require('supertest');
const app = require('../src/app');
const store = require('../src/store');

beforeEach(() => {
  store.reset();
});

// Descomentar para comprobar que un test fallido detiene el pipeline
// describe('Test que falla intencionalmente', () => {
//   it('falla intencionalmente', async () => {
//     expect(true).toBe(false);
//   });
// });

describe('GET /health', () => {
  it('responde 200 con status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.version).toBeDefined();
  });
});

describe('GET /tasks', () => {
  it('devuelve una lista vacía al inicio', async () => {
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('devuelve las tareas creadas', async () => {
    store.create('Tarea 1');
    store.create('Tarea 2');
    const res = await request(app).get('/tasks');
    expect(res.body).toHaveLength(2);
  });
});

describe('GET /tasks/:id', () => {
  it('devuelve una tarea existente', async () => {
    const task = store.create('Leer documentación');
    const res = await request(app).get(`/tasks/${task.id}`);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: task.id, title: 'Leer documentación', done: false });
  });

  it('devuelve 404 si no existe', async () => {
    const res = await request(app).get('/tasks/999');
    expect(res.status).toBe(404);
  });
});

describe('POST /tasks', () => {
  it('crea una tarea', async () => {
    const res = await request(app).post('/tasks').send({ title: '  Configurar pipeline  ' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, title: 'Configurar pipeline', done: false });
  });

  it('rechaza una tarea sin título', async () => {
    const res = await request(app).post('/tasks').send({});
    expect(res.status).toBe(400);
  });

  it('rechaza un título vacío', async () => {
    const res = await request(app).post('/tasks').send({ title: '   ' });
    expect(res.status).toBe(400);
  });

  it('rechaza un JSON mal formado', async () => {
    const res = await request(app)
      .post('/tasks')
      .set('Content-Type', 'application/json')
      .send('{"title":');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('JSON inválido');
  });
});

describe('PATCH /tasks/:id', () => {
  it('marca una tarea como completada', async () => {
    const task = store.create('Escribir tests');
    const res = await request(app).patch(`/tasks/${task.id}`).send({ done: true });
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(true);
  });

  it('rechaza "done" no booleano', async () => {
    const task = store.create('Escribir tests');
    const res = await request(app).patch(`/tasks/${task.id}`).send({ done: 'sí' });
    expect(res.status).toBe(400);
  });

  it('devuelve 404 si no existe', async () => {
    const res = await request(app).patch('/tasks/999').send({ done: true });
    expect(res.status).toBe(404);
  });
});

describe('DELETE /tasks/:id', () => {
  it('elimina una tarea', async () => {
    const task = store.create('Borrar esto');
    const res = await request(app).delete(`/tasks/${task.id}`);
    expect(res.status).toBe(204);
    expect(store.getAll()).toHaveLength(0);
  });

  it('devuelve 404 si no existe', async () => {
    const res = await request(app).delete('/tasks/999');
    expect(res.status).toBe(404);
  });
});

describe('Rutas desconocidas', () => {
  it('devuelve 404', async () => {
    const res = await request(app).get('/no-existe');
    expect(res.status).toBe(404);
  });
});