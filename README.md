# Minigram

Red social de fotografía: los usuarios se registran, publican imágenes, comentan y dan «me gusta».

El proyecto está hecho en cinco fases. En cada una, la misma aplicación evoluciona hacia una arquitectura más separada: de un monolito con SQLite a microservicios detrás de un gateway.

**Tecnologías:** Angular · Node.js · Express · PostgreSQL · SQLite · Docker Compose · Traefik · JWT · bcrypt

## Fases

| Fase | Carpeta | Arquitectura |
|---|---|---|
| 1 | `monolito-sqlite` | Monolito con Node.js + Express y SQLite, todo en un solo contenedor |
| 2 | `monolito-postgres` | El mismo monolito con PostgreSQL dentro del mismo contenedor |
| 3 | `2_dos-capas` | Dos capas: backend y base de datos PostgreSQL en contenedores separados |
| 4 | `3_tres-capas` | Tres capas: frontend en Angular, API con Express y PostgreSQL, cada uno en su contenedor |
| 5 | `4_microservicios` | Cuatro microservicios (autenticación, publicaciones, comentarios y «me gusta») detrás de Traefik |

## Cómo arrancarlo

Necesitas Docker. Entra en la carpeta de la fase que quieras probar y ejecuta:

```bash
docker compose up --build
```

- Fases 1 a 3: la API queda en `http://localhost:3000`.
- Fase 4: la web queda en `http://localhost:4200`.
- Fase 5: la web queda en `http://frontend.localhost`.

## Usuarios de prueba

En las fases 4 y 5 la base de datos ya viene con usuarios de prueba: **ana**, **luis**, **marta** y **pedro**, todos con la contraseña `123456`. También se puede crear un usuario nuevo desde «Crear una cuenta».

> Proyecto en desarrollo.
