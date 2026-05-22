import React, {createContext, useState} from "react";
import {ChildrenPropsType, CourseContextType, CourseType} from "./CourseContext.types.ts";

const CourseContext = createContext<CourseContextType | null>(null);

const CourseContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [course, setCourse] = useState<CourseType>({id: 1, title: "", description: ""} as CourseType);
    const handleSetCourse = (course: CourseType) => {
        setCourse(course)
    }

    return <CourseContext.Provider
        value={{
            course,
            handleSetCourse
        }}>
        {children}</CourseContext.Provider>;
}

export {CourseContext, CourseContextProvider}
