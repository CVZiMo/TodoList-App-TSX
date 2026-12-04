// src/components/atoms/Badge.tsx
// An atom component that returns in a span a value. The amount of tasks there are.
import './Badge.css'

type BadgeProps = {
    number: number
}

export default function Badge({ number }: BadgeProps) {
    return <span className="badge">{number}</span>
}