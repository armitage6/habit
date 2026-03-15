import type { FilterHabit } from '../interfaces/filter.interface';


interface Props {
    field: FilterHabit
    setIsSelectBtn: React.Dispatch<React.SetStateAction<FilterHabit>>
}


export const SearchHabits = ({ field, setIsSelectBtn }: Props) => {
    return (
        <>
            <button className='search-field' onClick={() => setIsSelectBtn(field)}>
                {field}
            </button>
        </>
    )
}
