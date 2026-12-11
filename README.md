# API de Tareas

API REST sencilla en Node.js + Express para el laboratorio de CI/CD con GitHub Actions.

## Requisitos
- Node.js 26 (ver `.nvmrc`)

## Uso
```bash
npm ci            # instalar dependencias exactas
npm run lint      # análisis estático
npm test          # tests
npm start         # arrancar en http://localhost:3000
```

## Endpoints
| Método | Ruta          | Descripción            |
|--------|---------------|------------------------|
| GET    | /health       | Estado de la API       |
| GET    | /tasks        | Listar tareas          |
| GET    | /tasks/:id    | Obtener una tarea      |
| POST   | /tasks        | Crear (`{ "title" }`)  |
| PATCH  | /tasks/:id    | Actualizar (`{ "done" }`) |
| DELETE | /tasks/:id    | Eliminar               |