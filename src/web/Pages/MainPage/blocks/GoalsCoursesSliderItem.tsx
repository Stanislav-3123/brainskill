type GoalsCoursesSliderItem = {
    id?: number,
    title: string,
    description: string,
}
export const GoalsCoursesSliderItem = ({title, description}: GoalsCoursesSliderItem) => {
    return <div
        className=" w-[300px] sm:w-[393px] sm:h-fit  h-[166px] flex-col justify-start items-start gap-[22px] inline-flex">
        <div
            className="px-4 text-center bg-white sm:text-xl h-fit py-4 rounded-[50px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1.00)] justify-center items-center inline-flex text-[#334dea] text-base font-semibold font-['Inter']">{title}</div>
        <div className="self-stretch text-white sm:text-base text-sm font-normal font-['Inter'] leading-snug">{description}</div>
    </div>
}