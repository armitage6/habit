import type { FilterHabit } from "./filter.interface"


export interface HabitObj {
    id: number
    task: string,
    completed: boolean,
    tipe: FilterHabit
}