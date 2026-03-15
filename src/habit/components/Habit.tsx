import type { HabitObj } from "../interfaces/habit.interface"

interface Props {
    item: HabitObj
    handledToggler: (id: number) => void
    handledDeleteHabit: (id: number) => void
    setIsSelectBtnEdit: React.Dispatch<React.SetStateAction<number | null>>
    setValueInput: React.Dispatch<React.SetStateAction<string>>
}

export const Habit = ({ item, handledToggler, handledDeleteHabit, setIsSelectBtnEdit, setValueInput }: Props) => {
    return (
        <>
            <div className="container-habit">
                <div className="info-habit">
                    <div className="field-habit">
                        <input
                            type="checkbox"
                            name=""
                            id=""
                            checked={item.completed}
                            onChange={() => handledToggler(item.id)}
                        />

                        <span>{item.task} </span>
                    </div>



                    <div className="btn-habit">
                        <button
                            className="edit"
                            onClick={() => {
                                setIsSelectBtnEdit(item.id)
                                setValueInput(item.task)
                            }}
                        >Editar</button>
                        <button
                            className="delete"
                            onClick={() => handledDeleteHabit(item.id)}
                        >X</button>
                    </div>

                </div>
            </div>
        </>
    )
}
