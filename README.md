# API de Tareas

[![CI/CD](https://github.com/AGomezSittima/lab-github-actions/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/AGomezSittima/lab-github-actions/actions/workflows/ci.yml)

API REST sencilla en Node.js + Express para el laboratorio de CI/CD con GitHub Actions.

## Requisitos
- Node.js 26 (ver `.nvmrc`)
- pnpm 12 (ver `packageManager` en `package.json`)

## Uso
```bash
pnpm install --frozen-lockfile  # instalar dependencias exactas
pnpm lint                       # análisis estático
pnpm test                       # tests
pnpm start                      # arrancar en http://localhost:3000
docker compose up --build       # arrancar la imagen Docker en local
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

## Pipeline CI/CD
Definido en [`.github/workflows/ci.yml`](.github/workflows/ci.yml). Se ejecuta en cada push a `main`:

1. **lint** y **test** (en paralelo): hadolint + ESLint; Jest con cobertura mínima del 80 %.
2. **build**: construye la imagen Docker, la prueba con un smoke test sobre `/health` y la publica en Amazon ECR.
3. **deploy**: despliega la imagen `sha-<commit>` en el servicio ECS Fargate `lab16-api-tareas`.

Los pasos comunes de preparación (pnpm, Node y dependencias) están en la acción compuesta [`.github/actions/setup`](.github/actions/setup/action.yml).

Secrets necesarios: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_SESSION_TOKEN`. Variable: `ECS_EXECUTION_ROLE_ARN`.
