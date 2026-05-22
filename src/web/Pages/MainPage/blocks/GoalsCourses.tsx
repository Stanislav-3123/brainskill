import {SliderContainer} from "../sliders/SliderContainer.tsx";

export const GoalsCourses = () => {
    return <div className="w-full flex flex-col gap-20 sm:gap-[150px]">
        <div className="flex flex-col-reverse  sm:flex-row gap-8">
            <div
                className="sm:w-[624px] sm:h-[274px] h-[220px] sm:pl-[94px] sm:pr-[95px] px-[23px] bg-[#131313] rounded-[32px] border-4 border-white justify-center items-center flex">
                <img className="mobile" src="/images/goalsModile.png" alt=""/>
                <img className="desktop" src="/images/goalsDektop.png" alt=""/>
            </div>
            <div className="goal-description-container">
                <div className="goal-title">Курсы под любые цели</div>
                <div className="goal-description">Освойте новую профессию на курсах! Мы предлагаем широкий выбор
                    направлений: от программирования и маркетинга до дизайна и менеджмента.
                </div>
            </div>
        </div>
        <SliderContainer/>
    </div>
}