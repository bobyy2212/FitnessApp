import { useState } from 'react'

function App() {
  const name = 'Bobyy'
  const [setsDone, setSetsDone] = useState(0)

  return (
    <>
      <h1>Welcome to Fitness Mania</h1>
      <p>Welcome, {name}!</p>
      <p>Sets done today {setsDone} </p>
      <button onClick={() => setSetsDone(setsDone + 1)}>Add set</button>
      <button onClick={() => setSetsDone(0)}>Reset set</button>
    </>
  )
}

export default App
