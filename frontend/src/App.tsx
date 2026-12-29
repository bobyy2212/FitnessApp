import { useState } from 'react'

type Exercise = {
  id: number
  name: string
  muscleGroup: string
}

const exercises: Exercise[] = [
  { id: 1, name: 'Bench press', muscleGroup: 'Chest' },
  { id: 2, name: 'Lat pulldown', muscleGroup: 'Back' },
  { id: 3, name: 'Overhead press', muscleGroup: 'Shoulders' },
]

function App() {
  const name = 'Bobyy'
  const [todaysExercises, setTodaysExercises] = useState<Exercise[]>([])

  return (
    <>
      <h1>Welcome to Fitness Mania</h1>
      <p>Welcome, {name}!</p>
      <ul>
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            {exercise.name} ({exercise.muscleGroup})
            <button disabled = {todaysExercises.some((e) => e.id === exercise.id)}
              onClick={() => setTodaysExercises([...todaysExercises, exercise])}
            >
              Add
            </button>
          </li>
        ))}
      </ul>

      <h2>Today's workout</h2>
      <ul>
        {todaysExercises.map((exercise) => (
          <li key={exercise.id}>{exercise.name}</li>
        ))}
      </ul>
    </>
  )
}

export default App
