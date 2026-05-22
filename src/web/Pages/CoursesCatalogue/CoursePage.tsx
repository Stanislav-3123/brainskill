import {useContext, useEffect} from "react";
import {Link} from "react-router-dom";
import {CourseContext} from "../../../context/CourseContext/CourseContext.tsx";
import {CourseContextType} from "../../../context/CourseContext/CourseContext.types.ts";
import {AuthContext} from "../../../context/AuthContext/AuthContext.tsx";
import {AuthContextType} from "../../../context/AuthContext/AuthContext.types.ts";
import {PreloaderContext} from "../../../context/ModalContext/PreloaderContext.tsx";
import {PreloaderContextType} from "../../../context/ModalContext/PreloaderContext.types.ts";
import PayModal from "../../Modal/PayModal.tsx";


const CoursePage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    const {course} = useContext(CourseContext) as CourseContextType
    const {isAuth} = useContext(AuthContext) as AuthContextType
    const {showPayModal, isModalOpen} = useContext(PreloaderContext) as PreloaderContextType
    const handleByCourse = async () => {
        showPayModal();
    };
    return (
        <div
            className="py-[80px] flex flex-col px-2 gap-4 sm:w-[800px] sm:py-[10px] bg-white rounded-[20px] sm:my-[90px]">
            <Link className="flex items-center gap-2" to={'/courses'}>
                <div className="course_arrow">
                    <svg className={"rotate-180"}
                         width="24" height="24" viewBox="0 0 24 24" fill="current"
                         xmlns="http://www.w3.org/2000/svg">
                        <g id="chevron_right">
                            <path id="Vector"
                                  d="M12.6 12.0008L8.69999 8.10078C8.51665 7.91745 8.42499 7.68411 8.42499 7.40078C8.42499 7.11745 8.51665 6.88411 8.69999 6.70078C8.88332 6.51745 9.11665 6.42578 9.39999 6.42578C9.68332 6.42578 9.91665 6.51745 10.1 6.70078L14.7 11.3008C14.8 11.4008 14.8708 11.5091 14.9125 11.6258C14.9542 11.7424 14.975 11.8674 14.975 12.0008C14.975 12.1341 14.9542 12.2591 14.9125 12.3758C14.8708 12.4924 14.8 12.6008 14.7 12.7008L10.1 17.3008C9.91665 17.4841 9.68332 17.5758 9.39999 17.5758C9.11665 17.5758 8.88332 17.4841 8.69999 17.3008C8.51665 17.1174 8.42499 16.8841 8.42499 16.6008C8.42499 16.3174 8.51665 16.0841 8.69999 15.9008L12.6 12.0008Z"
                                  fill="current"/>
                        </g>
                    </svg>
                </div>
                <div className={"text-black text-sm font-bold font-['Inter']"}>Назад</div>
            </Link>
            <div className="course-title">Курс {course.title}</div>
            <div className="course-description-container">
                {course.description}
            </div>
            <div className="course-price">Цена: {course.price} руб.</div>
            <div className="flex flex-col gap-2">
                {isAuth ? <button className="buy-btn" onClick={handleByCourse}>Купить</button>
                    : <Link className="buy-btn" to={'/login'}>Купить</Link>}
                {isAuth ? <button className="enter-btn">Добавить в корзину</button>
                    : <Link className="enter-btn" to={'/login'}>Добавить в корзину</Link>}
            </div>
            {isModalOpen ? <PayModal/> : null}
        </div>
    );
};

export default CoursePage;