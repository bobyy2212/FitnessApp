# myFitnessApp: Project Notes

Living document for ideas, decisions and progress. Update it at the end of each session.

## Goal

- Build a gym app with a Java backend and a web frontend.
- Learn frontend development along the way (starting level: a little HTML/CSS/JS).

## How we work

- No rushing: discuss each step before doing it.
- Bobby writes the frontend code; Claude guides, explains and reviews.
- The backend is written together.

## The idea

Log today's workout, and the app suggests what to do in the next session.

## Decisions

| Date | Decision |
|------|----------|
| 2026-12-19 | Project: gym app with workout suggestions |
| 2026-12-19 | Bobby writes the frontend, with guidance |
| 2026-12-19 | Suggestions choose what to train next (not weight progression, for now) |
| 2026-12-19 | Training split: upper / lower body |
| 2026-12-19 | Exercises stay fixed between sessions, no rotation |
| 2026-12-19 | First version: three screens (below); consider more afterwards |
| 2026-12-19 | Frontend: React + TypeScript |
| 2026-12-19 | Backend: Spring Boot, Maven, PostgreSQL (in Docker) |
| 2026-12-19 | A workout is either upper or lower, never mixed |
| 2026-12-19 | Bodyweight exercises: weight is the added weight only, `0` means none |
| 2026-12-19 | Gmail login comes after version 1; until then, one hardcoded user |
| 2026-12-19 | First suggestion ever (no workouts saved): upper, with the most popular exercises |
| 2026-12-19 | Saved workouts can be deleted but not edited in version 1 |
| 2026-12-19 | Stay on Java 22 for now; move to 25 (LTS) later, before putting the app online |
| 2026-12-19 | Flyway creates the tables; Hibernate only validates them |
| 2026-12-19 | Backend: Spring Boot 4.2.1, compiled for Java 21 (runs on the installed Java 22) |
| 2026-12-29 | An exercise can be added to a workout only once; extra rounds are more sets of it |
| 2026-12-29 | Code is on GitHub: https://github.com/bobyy2212/FitnessApp (branch `master`) |

## First version

1. **Log workout:** pick exercises from a predefined list (about 20), add sets with reps and weight
2. **History:** past workouts, newest first
3. **Next workout:** the suggestion

## Suggestion rules

1. Last session was upper: suggest lower, and the other way round.
2. Suggest the same exercises as the last session of that type.
3. Show the last sets, reps and weight next to each exercise.
4. No earlier session of that type: suggest one default exercise per muscle group (the most popular one).
5. No workouts at all: suggest upper, using rule 4.

Muscle groups:

- Upper: chest, back, shoulders, biceps, triceps
- Lower: quads, hamstrings, glutes, calves

## Exercise list

The default for each muscle group is in bold (`is_default`).

| Type | Muscle group | Exercises |
|------|--------------|-----------|
| Upper | Chest | **Bench press**, Incline dumbbell press, Push-ups |
| Upper | Back | **Lat pulldown**, Pull-ups, Barbell row |
| Upper | Shoulders | **Overhead press**, Lateral raise |
| Upper | Biceps | **Dumbbell curl**, Hammer curl |
| Upper | Triceps | **Triceps pushdown**, Dips |
| Lower | Quads | **Squat**, Leg press |
| Lower | Hamstrings | **Romanian deadlift**, Leg curl |
| Lower | Glutes | **Hip thrust**, Bulgarian split squat |
| Lower | Calves | **Standing calf raise**, Seated calf raise |

## Data model

| Table | Columns |
|-------|---------|
| `app_user` | `id`, `email` (unique), `name`, `google_id` (empty until login exists) |
| `exercise` | `id`, `name`, `muscle_group`, `is_default` |
| `workout` | `id`, `user_id`, `type` (UPPER/LOWER), `workout_date`, `created_at` |
| `workout_exercise` | `id`, `workout_id`, `exercise_id`, `position` |
| `workout_set` | `id`, `workout_exercise_id`, `set_number`, `reps`, `weight_kg` |

- A user has many workouts, a workout has many exercises in order, and each of those has many sets.
- `is_default` marks the exercise to suggest for a muscle group when there is no earlier session (rule 4).
- The suggestion has no table: it is calculated from past workouts.

## REST API

| Request | What it does |
|---------|--------------|
| `GET /api/exercises?type=UPPER` | Lists the exercises to pick from |
| `POST /api/workouts` | Saves a finished workout |
| `GET /api/workouts` | Lists past workouts, newest first |
| `DELETE /api/workouts/{id}` | Deletes a workout |
| `GET /api/workouts/next` | Returns the suggestion |

Body of `POST /api/workouts` (list order gives `position` and `set_number`):

```json
{
  "type": "UPPER",
  "date": "2026-12-19",
  "exercises": [
    { "exerciseId": 1, "sets": [{ "reps": 8, "weightKg": 60 }] }
  ]
}
```

Response of `GET /api/workouts/next` (`lastSets` is empty if there is no earlier session of that type):

```json
{
  "type": "LOWER",
  "exercises": [
    { "exerciseId": 12, "name": "Squat", "lastSets": [{ "reps": 5, "weightKg": 80 }] }
  ]
}
```

## Open questions

- Main goal: career or fun?

## Ideas for later

- Weight/rep progression suggestions (strong candidate for version 2)
- Progress charts per exercise
- Exercise rotation
- Other splits (push/pull/legs, full body)
- Rest timer
- Personal records
- Login with Google (Gmail) and multiple users
- AI-generated suggestions

## Steps

- [x] 1. Choose the project
- [x] 2. Define the first version
- [x] 3. Choose the tech stack
- [x] 4. Design the data model and REST API
- [x] 5. Set up the project
  - [x] Git repository
  - [x] Database: PostgreSQL 17 in Docker, using `docker-compose.yml`
  - [x] Backend: Spring Boot project in `backend/`
  - [x] Frontend: React + TypeScript project in `frontend/` (Vite)
  - [x] First React exercise: "Sets done" counter with add and reset buttons. Covered: JSX, `useState`, `onClick`, arrow functions
- [ ] 6. Build feature by feature
  - [ ] Log workout screen, in small pieces:
    - [x] 1. Show a list of exercises from a hardcoded array (type, array, `map`)
    - [x] 2. Pick an exercise and add it to today's workout (array state, spread, `some`, `disabled`)
    - [ ] 3. Add sets with reps and weight (inputs, forms) (next)
    - [ ] 4. Backend together: `GET /api/exercises`, `POST /api/workouts`
    - [ ] 5. Connect the frontend to the backend
  - The "Sets done" counter was removed on 2026-12-29.
- Concepts learned are summarised in `LEARNING_NOTES.md`.

## Setup checklist (checked 2026-12-19)

- [x] Java 22.0.2
- [x] Maven 3.10.3
- [x] Git
- [x] Docker Desktop installed (must be started before use)
- [x] Node.js 26.15.1 (LTS), npm 11.21.3

## Daily start

1. Open Docker Desktop, then run `docker compose up -d` in the project root. This starts only the database.
2. Frontend: `npm run dev` in `frontend/`, then open http://localhost:5173. Keep that terminal open; "localhost refused to connect" means the dev server isn't running.

Norton replaces HTTPS certificates, which breaks Java and possibly Node downloads:

- Maven: fixed with the user variable `MAVEN_OPTS=-Djavax.net.ssl.trustStoreType=Windows-ROOT`.
- npm, only if it shows a certificate error: `$env:NODE_USE_SYSTEM_CA = "1"`.
- Git push/pull: fixed for this repository with `git config http.sslBackend schannel` (uses the Windows certificate store).
