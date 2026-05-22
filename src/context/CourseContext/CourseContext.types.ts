import {ReactNode} from "react";

export type CourseContextType = {
    course: CourseType
    handleSetCourse: (course: CourseType) => void
}
export type CourseType = {
    id: number
    title: string
    description: string
    price: number
    link?: string
}
export type ChildrenPropsType = {
    children: ReactNode
}
