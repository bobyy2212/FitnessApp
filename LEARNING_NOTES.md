# Learning notes

Short notes on the concepts learned, to read again later. Add to them each session.

## Session 1 (2026-12-20): React basics

### Component

A function that returns JSX: what should appear on the page.

```tsx
function App() {
  return <h1>Hello</h1>
}

export default App
```

- A component must return **one** outer element. `<>...</>` (a **fragment**) groups several without adding anything to the page.

### JSX and `{ }`

JSX looks like HTML, but lives inside TypeScript. Curly braces put JavaScript inside it:

```tsx
const name = 'Bobby'
<p>Welcome, {name}!</p>
```

- Text outside the braces is plain text: `{exercise.name} ({exercise.muscleGroup})` shows `Bench press (Chest)`.
- `<` and `>` mean tags in JSX, so a loose `>` in text is an error.

### State with `useState`

React's memory for a value that changes:

```tsx
const [setsDone, setSetsDone] = useState(0)
```

- `useState(0)`: start at 0 (used only the first time).
- `setsDone`: the current value. Read it.
- `setSetsDone`: the function that changes it. Calling it makes React **run the component again** and redraw the page.
- Naming: `thing` and `setThing`. Two words are joined with a capital letter (camelCase): `caloriesBurned`, `setCaloriesBurned`.
- Never change the value directly (`setsDone = setsDone + 1`). React won't notice.

**Key idea:** you don't change the page yourself. You change the state, and React redraws the page from it.

### Lambdas (arrow functions)

A small function without a name, usually handed to something else to run later.

```tsx
() => setSetsDone(0)     // no input
(x) => x + 1             // one input, returns x + 1
```

Same as Java's `() -> ...` and `x -> x + 1`.

### Handling clicks

```tsx
<button onClick={() => setSetsDone(setsDone + 1)}>Add set</button>
<button onClick={() => setSetsDone(0)}>Reset</button>
```

- `onClick={() => ...}` gives the button instructions to run **on each click**.
- `onClick={setSetsDone(0)}` without `() =>` runs **immediately**, while the page is drawn. Wrong.

### TypeScript types

A type describes the shape of an object, like a Java record:

```tsx
type Exercise = {
  id: number
  name: string
  muscleGroup: string
}
```

An array of them: `const exercises: Exercise[] = [ { id: 1, name: 'Bench press', muscleGroup: 'Chest' } ]`

### Showing a list with `map`

`map` turns each item into something else, like `stream().map()` in Java:

```tsx
<ul>
  {exercises.map((exercise) => (
    <li key={exercise.id}>{exercise.name} ({exercise.muscleGroup})</li>
  ))}
</ul>
```

- Each item needs a unique `key`, so React can tell them apart.
- `))}` closes, in order: `=> (`, `map(`, then `{exercises`.

### Fixing errors

- With several errors, fix the **first** one. The others are often caused by it.
- Most errors so far were brackets or tags that were opened but not closed.
- IntelliJ highlights the matching bracket when the cursor is next to one.

### IntelliJ shortcuts

| Shortcut | What it does |
|---|---|
| Ctrl + Alt + L | Reformat code |
| Shift + F6 | Rename everywhere |
| Ctrl + Alt + O | Remove unused imports |
| Ctrl + / | Comment or uncomment the line |
| Ctrl + D | Duplicate the line |
| Alt + Shift + Up/Down | Move the line |
