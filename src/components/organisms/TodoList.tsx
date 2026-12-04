// src/components/organisms/TodoList.tsx
import type { Todo } from '../../types'
import TodoItem from '../molecules/TodoItem'
import './TodoList.css'

type TodoListProps = {
    todos: Todo[]
    onToggle: (id: string) => void
    onDelete: (id: string) => void
    }

    export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
    if (todos.length === 0) {
        return <p className="empty">No tasks yet. Add the first one!</p>
    }

    return (
        <ul className="todo-list">
        {todos.map((todo) => (
            <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            />
        ))}
        </ul>
    )
}