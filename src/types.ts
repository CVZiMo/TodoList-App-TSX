// src/types.ts
export type Todo = {
    id: string
    text: string
    done: boolean
}

// the three filters of the app
export type Filter = 'all' | 'pending' | 'done'