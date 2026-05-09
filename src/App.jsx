import { useEffect, useState } from "react"
import { NewTodoForm } from "./NewTodoForm.jsx"
import { TodoList } from "./TodoList.jsx"
import "./styles.css"

export default function App() {
  const [toDos, setToDos] = useState(() => {
    const localValue = localStorage.getItem("ITEMS")

    if (localValue == null) return []

    return JSON.parse(localValue)
  })

  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(toDos))
  }, [toDos])

  function addToDo(title) {
    setToDos(currentToDos => [
      ...currentToDos,
      { id: crypto.randomUUID(), title, completed: false },
    ])
  }

  function toggleToDo(id, completed) {
    setToDos(currentToDos =>
      currentToDos.map(toDo =>
        toDo.id === id ? { ...toDo, completed } : toDo
      )
    )
  }

  function deleteToDo(id) {
    setToDos(currentToDos =>
      currentToDos.filter(toDo => toDo.id !== id)
    )
  }

  return (
    <>
      <NewTodoForm onSubmit={addToDo} />
      <h1 className="header">Todo List</h1>
      <TodoList
        toDos={toDos}
        toggleToDo={toggleToDo}
        deleteToDo={deleteToDo}
      />
    </>
  )
}