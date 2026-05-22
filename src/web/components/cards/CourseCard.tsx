import "./cards.css"
import {Link} from "react-router-dom";

type CourseCardPropsType = {
    title: string,
    description?: string,
    price?: number,
}

const CourseCard = ({title, description, price}: CourseCardPropsType) => {
    return (
        <Link to={`/courses/${title}`}>
            <div className="course_card">
                <div className="text-white text-base font-normal font-['Prosto One'] uppercase">{title}</div>
                <div>
                    <div className="course_description_title">Описание:</div>
                    <div className="text-[#131313] text-sm font-semibold font-['Inter']">{description}</div>
                </div>
                <div className="course_card_price">Цена: {price} руб.</div>
            </div>
        </Link>
    );
};

export default CourseCard;