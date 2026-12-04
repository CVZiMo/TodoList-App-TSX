// src/components/molecules/AddTodoForm.tsx
import { useState, type FormEvent } from 'react'
import Input from '../atoms/Input'
import Button from '../atoms/Button'
import './AddTodoForm.css'

type AddTodoFormProps = {
    onAdd: (text: string) => void
    }

    export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
    const [text, setText] = useState('')

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault() // prevents the browser from reloading the page
        const clean = text.trim()
        if (!clean) return
        onAdd(clean)
        setText('')
    }

    return (
        <form className="add-form" onSubmit={handleSubmit}>
        <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="New task..."
        />
        <Button type="submit">Add</Button>
        </form>
    )
}