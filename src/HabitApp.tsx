import { useState } from "react"
import { Header } from "./components/Header"
import { AddHabit } from "./habit/components/AddHabit"
import { ContainerHabit } from "./habit/components/ContainerHabit"
import type { HabitObj } from "./habit/interfaces/habit.interface"
import type { FilterHabit } from "./habit/interfaces/filter.interface"

export const HabitApp = () => {

    const [habit, setHabit] = useState<HabitObj[]>([]);
    const [valueInput, setValueInput] = useState('');
    const [isSelectBtn, setIsSelectBtn] = useState<FilterHabit>('');
    const [isSelectBtnEdit, setIsSelectBtnEdit] = useState<number | null>(null);
    const [isSelectBtnFilter, setIsSelectBtnFilter] = useState<FilterHabit>('todos');

    const [point, setPoint] = useState(0);



    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (valueInput.trim() === '') return;


        if (isSelectBtnEdit !== null) {
            handledUpdateHabit();
            return
        }


        const newHabit = {
            id: Date.now(),
            task: valueInput,
            completed: false,
            tipe: isSelectBtn,
        }

        setHabit([...habit, newHabit]);

        setValueInput('')
    }

    const handledUpdateHabit = () => {

        const updateHabit = habit.map((item) => {
            if (item.id === isSelectBtnEdit) {


                return {
                    ...item,
                    completed: false,
                    task: valueInput,
                    tipe: isSelectBtn,
                }
            }
            return item;
        })

        setHabit(updateHabit);
        setIsSelectBtnEdit(null)
        setValueInput('');

    }

    const handledToggler = (id: number) => {

        const updateHabit = habit.map((item) => {
            if (item.id === id) {

                if (item.completed) {
                    setPoint((prev) => prev - 10);
                } else {
                    setPoint((prev) => prev + 10);
                }

                return {
                    ...item,
                    completed: !item.completed
                }
            }
            return item;
        })
        setHabit(updateHabit);

    }

    const handledDeleteHabit = (id: number) => {
        const updateHabit = habit.filter((item) => item.id !== id);
        setHabit(updateHabit);
    }


    const filteredHabits = habit.filter((item) => {
        if (isSelectBtnFilter === 'todos') return true;
        return item.tipe === isSelectBtnFilter;
    });

    return (
        <>
            <Header
                point={point}
            />

            <AddHabit
                valueInput={valueInput}
                setValueInput={setValueInput}
                handleSubmit={handleSubmit}
                setIsSelectBtn={setIsSelectBtn}
                isSelectBtnEdit={isSelectBtnEdit}
            />


            <ContainerHabit
                habit={habit}
                setIsSelectBtnEdit={setIsSelectBtnEdit}
                handledToggler={handledToggler}
                handledDeleteHabit={handledDeleteHabit}
                setValueInput={setValueInput}

                setIsSelectBtnFilter={setIsSelectBtnFilter}
                isSelectBtnFilter={isSelectBtnFilter}

                filteredHabits={filteredHabits}
            />


        </>
    )
}
