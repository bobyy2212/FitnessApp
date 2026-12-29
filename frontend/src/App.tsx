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
  const [setsDone, setSetsDone] = useState(0)
  const [todaysExercises, setTodaysExercises] = useState<Exercise[]>([])

  return (
    <>
      <h1>Welcome to Fitness Mania</h1>
      <p>Welcome, {name}!</p>
      <p>Sets done today {setsDone}</p>
      <button onClick={() => setSetsDone(setsDone + 1)}>Add set</button>
      <button onClick={() => setSetsDone(0)}>Reset set</button>
      <ul>
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            {exercise.name} ({exercise.muscleGroup})
            <button onClick={() => setTodaysExercises([...todaysExercises,exercise]) }>Add</button>
          </li>
        ))}
      </ul>

       <p>Exercises today: {todaysExercises.length}</p>
    </>
  )
}

export default App
