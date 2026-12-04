// src/components/atoms/Checkbox.tsx
import './Checkbox.css'

type CheckboxProps = {
    checked: boolean
    onChange: () => void
    id?: string
}

export default function Checkbox({ checked, onChange, id }: CheckboxProps) {
    return (
        <input
        id={id}
        type="checkbox"
        className="checkbox"
        checked={checked}
        onChange={onChange}
        />
    )
}