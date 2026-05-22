import React, {createContext, useState} from "react";
import {ChildrenPropsType, BasketContextType} from "./BasketContext.types.ts";
import {CourseType} from "../CourseContext/CourseContext.types.ts";

const BasketContext = createContext<BasketContextType | null>(null);

const BasketContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [openBasket, setOpenBasket] = useState<boolean>(false);
    const handleOpenBasket = () => {
        setOpenBasket(prevState => !prevState);
    }
    const [basket, setBasket] = useState<CourseType[]>([]);
    const handleAddCourseToBasket = (course: CourseType) => {
        const isCourseInBasket = basket.some(course => course.id === course.id);
        const updateBasket = [...basket, course]
        if (!isCourseInBasket) {
            setBasket(updateBasket)
        }
    }
    const handleRemoveCourseFromBasket = (courseId: number) => {
        setBasket(prevBasket => prevBasket.filter(course => course.id !== courseId));
    };
    const clearBasket = () => {
        setBasket([])
    }
    return <BasketContext.Provider
        value={{
            handleOpenBasket,
            openBasket,
            basket,
            handleAddCourseToBasket,
            handleRemoveCourseFromBasket,
            clearBasket
        }}>
        {children}</BasketContext.Provider>;
}

export {BasketContext, BasketContextProvider}
