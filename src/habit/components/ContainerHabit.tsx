import type { FilterHabit as FilterHabitType } from "../interfaces/filter.interface"
import type { HabitObj } from "../interfaces/habit.interface"
import { filterHabit, filterHabitSearch } from "../utilitis/filter"
import { FilterHabit } from "./FilterHabit"
import { Habit } from "./Habit"

interface Props {
    habit: HabitObj[]
    setIsSelectBtnEdit: React.Dispatch<React.SetStateAction<number | null>>
    handledToggler: (id: number) => void
    handledDeleteHabit: (id: number) => void
    setValueInput: React.Dispatch<React.SetStateAction<string>>

    setIsSelectBtnFilter: React.Dispatch<React.SetStateAction<FilterHabitType>>
    isSelectBtnFilter: FilterHabitType

    filteredHabits: HabitObj[]
}


export const ContainerHabit = ({ setIsSelectBtnEdit, handledToggler, handledDeleteHabit, setValueInput, setIsSelectBtnFilter, filteredHabits }: Props) => {
    return (
        <>
            <div className="container-field-filter">
                {filterHabitSearch.map((item) => (
                    <FilterHabit
                        key={item}
                        field={item}
                        setIsSelectBtnFilter={setIsSelectBtnFilter}
                    />
                ))}
            </div>



            {filteredHabits.map((item) => (
                <Habit
                    key={item.id}
                    item={item}
                    handledToggler={handledToggler}
                    handledDeleteHabit={handledDeleteHabit}
                    setIsSelectBtnEdit={setIsSelectBtnEdit}
                    setValueInput={setValueInput}
                />
            ))}


        </>
    )
}
