// src/components/organisms/TodoFilters.tsx
import type { Filter } from '../../types'
import Button from '../atoms/Button'
import './TodoFilters.css'

type TodoFiltersProps = {
    filter: Filter
    onChange: (filter: Filter) => void
    }

    const options: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'done', label: 'Done' },
    ]

    export default function TodoFilters({ filter, onChange }: TodoFiltersProps) {
    return (
        <div className="todo-filters">
        {options.map((option) => (
            <Button
            key={option.value}
            variant={filter === option.value ? 'primary' : 'secondary'}
            onClick={() => onChange(option.value)}
            >
            {option.label}
            </Button>
        ))}
        </div>
    )
}