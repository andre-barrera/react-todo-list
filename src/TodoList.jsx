import { TodoItem } from "./TodoItem.jsx"

export function TodoList ( {toDos, toggleToDo, deleteToDo} ) {
    return (
        <ul className="list">
            {toDos.length === 0 && "No To Dos"}
            {toDos.map (toDo => {
            return (
                <TodoItem {...toDo} toggleToDo={toggleToDo} deleteToDo={deleteToDo} key={toDo.id} />
            )
            })}
        </ul>
        )
}