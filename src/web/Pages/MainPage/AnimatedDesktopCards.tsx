import {useState} from "react";
import {Link} from "react-router-dom";

export const AnimatedDesktopCards = () => {
    const [isActive, setIsActive] = useState<boolean>(false)

    return <div className="desktop relative pt-[200px]"
                onMouseEnter={() => setIsActive(true)}
                onMouseLeave={() => setIsActive(false)}>
        <div
            className={isActive ?
                "absolute rotate-[0deg] left-[-180px] duration-500 w-[324px] h-[461px] p-4 bg-white rounded-[32px] border-2 border-black flex-col justify-between items-start gap-[25px] flex"
                :
                "absolute rotate-[-30deg] left-[0px] duration-500 w-[324px] h-[461px] p-4 bg-white rounded-[32px] border-2 border-black flex-col justify-between items-start gap-[25px] flex"}>
            <img src={"/images/card1Desktop.png"} alt="" className=""/>
            <div
                className="text-[#131313] text-2xl font-normal font-['Prosto One'] uppercase leading-[38.40px]">Веб
                дизайн с нуля
            </div>
            <Link to={"/courses"} className="popular-courses-link">
                Подробнее
                <svg width="24" height="24" viewBox="0 0 24 24"
                     fill="none"
                     xmlns="http://www.w3.org/2000/svg">
                    <g id="chevron_right">
                        <path id="Vector"
                              d="M12.5998 11.9998L8.6998 8.0998C8.51647 7.91647 8.4248 7.68314 8.4248 7.3998C8.4248 7.11647 8.51647 6.88314 8.6998 6.6998C8.88314 6.51647 9.11647 6.4248 9.3998 6.4248C9.68314 6.4248 9.91647 6.51647 10.0998 6.6998L14.6998 11.2998C14.7998 11.3998 14.8706 11.5081 14.9123 11.6248C14.954 11.7415 14.9748 11.8665 14.9748 11.9998C14.9748 12.1331 14.954 12.2581 14.9123 12.3748C14.8706 12.4915 14.7998 12.5998 14.6998 12.6998L10.0998 17.2998C9.91647 17.4831 9.68314 17.5748 9.3998 17.5748C9.11647 17.5748 8.88314 17.4831 8.6998 17.2998C8.51647 17.1165 8.4248 16.8831 8.4248 16.5998C8.4248 16.3165 8.51647 16.0831 8.6998 15.8998L12.5998 11.9998Z"
                              fill="white"/>
                    </g>
                </svg>
            </Link>
        </div>
        <div
            className={isActive ?
                "z-10 absolute left-[200px] w-[324px] h-[461px] duration-500 p-4 bg-white rounded-[32px] border-2 border-black flex-col justify-between items-start gap-[25px] flex"
                :
                "absolute left-[0px] duration-500 w-[324px] h-[461px] p-4 bg-white rounded-[32px] border-2 border-black flex-col justify-between items-start gap-[25px] flex"}>
            <img src={"/images/card2Desktop.png"} alt=""/>
            <div
                className="text-[#131313] text-2xl font-normal font-['Prosto One'] uppercase leading-[38.40px]">Фронтенд
                разработчик
            </div>
            <Link to={"/courses"} className="popular-courses-link">
                Подробнее
                <svg width="24" height="24" viewBox="0 0 24 24"
                     fill="none"
                     xmlns="http://www.w3.org/2000/svg">
                    <g id="chevron_right">
                        <path id="Vector"
                              d="M12.5998 11.9998L8.6998 8.0998C8.51647 7.91647 8.4248 7.68314 8.4248 7.3998C8.4248 7.11647 8.51647 6.88314 8.6998 6.6998C8.88314 6.51647 9.11647 6.4248 9.3998 6.4248C9.68314 6.4248 9.91647 6.51647 10.0998 6.6998L14.6998 11.2998C14.7998 11.3998 14.8706 11.5081 14.9123 11.6248C14.954 11.7415 14.9748 11.8665 14.9748 11.9998C14.9748 12.1331 14.954 12.2581 14.9123 12.3748C14.8706 12.4915 14.7998 12.5998 14.6998 12.6998L10.0998 17.2998C9.91647 17.4831 9.68314 17.5748 9.3998 17.5748C9.11647 17.5748 8.88314 17.4831 8.6998 17.2998C8.51647 17.1165 8.4248 16.8831 8.4248 16.5998C8.4248 16.3165 8.51647 16.0831 8.6998 15.8998L12.5998 11.9998Z"
                              fill="white"/>
                    </g>
                </svg>
            </Link>
        </div>
    </div>
}