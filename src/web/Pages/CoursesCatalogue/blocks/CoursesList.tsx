import {useContext, useEffect, useState} from "react";
import {CourseContextType, CourseType} from "../../../../context/CourseContext/CourseContext.types.ts";
import axios from "axios";
import {CourseContext} from "../../../../context/CourseContext/CourseContext.tsx";
import CourseCard from "../../../components/cards/CourseCard.tsx";

export const CoursesList = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const [courses, setCourses] = useState<CourseType[]>([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`/api/course/all`);
                setCourses(Array.isArray(response.data.result) ? response.data.result : []);
            } catch (error) {
                setCourses([])
            }
        };
        fetchData();
    }, []);
    const {handleSetCourse} = useContext(CourseContext) as CourseContextType
    return (
        <div className="courses-list-container">
            {courses.length > 0 ? (
                <div className="courses_list">{courses.map(c => <div onClick={() => handleSetCourse(c)}><CourseCard
                    description={c.description}
                    price={c.price}
                    title={c.title}
                /></div>)}</div>)
                : (<div>Нет курсов в наличии</div>)}
        </div>
    );
};
