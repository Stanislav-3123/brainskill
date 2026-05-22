import {ReactNode} from "react";
import {CourseType} from "../CourseContext/CourseContext.types.ts";

export type BasketContextType = {
    handleOpenBasket: () => void
    openBasket: boolean
    basket: CourseType[]
    handleAddCourseToBasket: (course: CourseType) => void
    handleRemoveCourseFromBasket: (courseId: number) => void
    clearBasket: () => void
}
export type ChildrenPropsType = {
    children: ReactNode
}
