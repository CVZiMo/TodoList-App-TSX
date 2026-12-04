// src/components/pages/TodosPage.tsx
import { useState } from 'react'
import type { Todo, Filter } from '../../types'
import TodoTemplate from '../templates/TodoTemplate'
import AddTodoForm from '../molecules/AddTodoForm'
import TodoFilters from '../organisms/TodoFilters'
import TodoList from '../organisms/TodoList'
import Badge from '../atoms/Badge'
import Button from '../atoms/Button'

const initialTodos: Todo[] = [
    { id: '1', text: 'Learn JSX', done: true },
    { id: '2', text: 'Practice props', done: false },
]

export default function TodosPage() {
    const [todos, setTodos] = useState(initialTodos)
    const [filter, setFilter] = useState<Filter>('all')

    const addTodo = (text: string) =>
        setTodos([...todos, { id: crypto.randomUUID(), text, done: false }])

    const toggleTodo = (id: string) =>
        setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

    const deleteTodo = (id: string) => setTodos(todos.filter((t) => t.id !== id))

    const deleteCompleted = () => setTodos(todos.filter((t) => !t.done))

    const pending = todos.filter((t) => !t.done).length // derived data: NOT state
    const hasCompleted = todos.some((t) => t.done) // derived data: NOT state

    // derived data: the filtered list is computed on every render, NOT stored in state
    const visibleTodos = todos.filter((t) => {
        if (filter === 'pending') return !t.done
        if (filter === 'done') return t.done
        return true
    })

    return (
        <TodoTemplate
        header={<h1>My tasks, there are <Badge number={pending} /> tasks left.</h1>}
        form={<AddTodoForm onAdd={addTodo} />}
        >
        <TodoFilters filter={filter} onChange={setFilter} />
        <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
        {hasCompleted && (
            <Button variant="secondary" onClick={deleteCompleted}>
            Delete completed
            </Button>
        )}
        </TodoTemplate>
    )
}