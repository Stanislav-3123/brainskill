import {Link} from "react-router-dom";

type PropsType = {
    title: string,
}


export const CourseLink = ({title}: PropsType) => {
    return (
        <Link to={'/courses'} className="course-link">
            {title}
        </Link>
    );
};
