import type { FilterHabit as FilterHabitType } from '../interfaces/filter.interface'


interface Props {
    field: FilterHabitType
    setIsSelectBtnFilter: React.Dispatch<React.SetStateAction<FilterHabitType>>
}


export const FilterHabit = ({ field, setIsSelectBtnFilter }: Props) => {
    return (
        <>
            <button
                className='search-field'
                onClick={() => {
                    setIsSelectBtnFilter(field)

                }}

            >
                {field}
            </button>
        </>
    )
}
