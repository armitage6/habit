import type { FilterHabit } from "../interfaces/filter.interface"
import { filterHabit } from "../utilitis/filter"
import { SearchHabits } from "./SearchHabits"


interface Props {
    setValueInput: React.Dispatch<React.SetStateAction<string>>
    handleSubmit: React.FormEventHandler<HTMLFormElement>
    setIsSelectBtn: React.Dispatch<React.SetStateAction<FilterHabit>>
    valueInput: string
    isSelectBtnEdit: number | null
}

export const AddHabit = ({ setValueInput, handleSubmit, setIsSelectBtn, valueInput, isSelectBtnEdit }: Props) => {
    return (

        <div className="container-search">
            <div className="bg-container">
                <h2>Agrega Tu Hábito</h2>
                <div className="container-field">
                    {filterHabit.map((item) => (
                        <SearchHabits key={item} field={item} setIsSelectBtn={setIsSelectBtn} />
                    ))}
                </div>


                <form onSubmit={handleSubmit}>
                    <div className="container-post">

                        <input
                            type="text"
                            placeholder="Qué piensas hacer hoy"
                            value={valueInput}
                            onChange={(e) => setValueInput(e.target.value)}
                        />
                        <button className="btn-submit " type="submit">{isSelectBtnEdit ? "Editar" : "Agregar"}</button>
                    </div>

                </form>
            </div>
        </div>

    )
}
