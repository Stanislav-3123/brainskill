import {Link} from "react-router-dom";
import {TitleCourseCard} from "./TitleCourseCard.tsx";
import {AnimatedDesktopCards} from "./AnimatedDesktopCards.tsx";
import {CoursesTitleCard} from "../../../consts/coursesTypes.ts";


export const ChoiceCourse = () => {
    return <div className="w-full flex flex-col sm:flex-row gap-6 sm:h-[680px] relative">
        <div
            className={"hidden sm:block absolute bottom-0 left-[-300px] text-white/30 text-9xl font-normal uppercase whitespace-nowrap"}>курсы
            курсы курсы курсы курсы
        </div>
        <div className="sm:w-[624px] sm:h-[414.23px] flex-col justify-start items-start sm:gap-8 flex gap-6">
            <div className="text-white text-[32px] sm:text-5xl font-normal font-['Prosto One'] uppercase">Выбирай курс,
                который подойдет<span className="text-[#334dea]"> именно тебе</span></div>
            <div className="text-white text-lg sm:text-2xl font-normal font-['Inter'] leading-[28.80px]">"Хочешь знать, как привлекать клиентов через интернет? Курс по digital-маркетингу научит тебя всему: от SEO до SMM. Стань экспертом в продвижении и увеличь доход своего бизнеса! 💻📈"
            </div>
            <div
                className="mobile flex flex-row gap-4 items-center text-white text-lg font-['Inter'] leading-[28.80px]">
                <img src="/images/blueFire.png" alt=""/>
                <div className="text-white text-sm font-normal font-['Arial'] leading-snug">Больше 10 направлений курсов
                    в нашем каталоге
                </div>
            </div>
            <Link className="popular-courses-link w-full sm:w-fit " to="/courses">В каталог
                <svg
                    className="rotate-[270deg]" width="24" height="24"
                    viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <g id="expand_more_FILL1_wght400_GRAD0_opsz24 (1) 1">
                        <path id="Vector"
                              d="M11.9998 14.9504C11.8665 14.9504 11.7415 14.9296 11.6248 14.8879C11.5081 14.8462 11.3998 14.7754 11.2998 14.6754L6.6998 10.0754C6.51647 9.89206 6.4248 9.65872 6.4248 9.37539C6.4248 9.09206 6.51647 8.85872 6.6998 8.67539C6.88314 8.49206 7.11647 8.40039 7.3998 8.40039C7.68314 8.40039 7.91647 8.49206 8.0998 8.67539L11.9998 12.5754L15.8998 8.67539C16.0831 8.49206 16.3165 8.40039 16.5998 8.40039C16.8831 8.40039 17.1165 8.49206 17.2998 8.67539C17.4831 8.85872 17.5748 9.09206 17.5748 9.37539C17.5748 9.65872 17.4831 9.89206 17.2998 10.0754L12.6998 14.6754C12.5998 14.7754 12.4915 14.8462 12.3748 14.8879C12.2581 14.9296 12.1331 14.9504 11.9998 14.9504Z"
                              fill="white"/>
                    </g>
                </svg>
            </Link>
        </div>
        <div className="sm:w-[624px] w-full ">
            <div className="w-full h-fit justify-start mobile items-start inline-flex overflow-y-hidden">
                <div className="flex flex-row gap-2 ">
                    {CoursesTitleCard.map(item => (
                        <TitleCourseCard
                            key={item.id}
                            title={item.title}
                            img={item.img}
                        />

                    ))}
                </div>

            </div>
            <AnimatedDesktopCards/>
            <div
                className="desktop items-center gap-4 w-[296px] text-white text-base font-normal font-['Inter'] leading-relaxed absolute top-[0px] right-0">
                <img src="/images/flameDesktop.png" alt=""/>
                Больше 10 направлений курсов в нашем каталоге
            </div>
        </div>
    </div>
}

