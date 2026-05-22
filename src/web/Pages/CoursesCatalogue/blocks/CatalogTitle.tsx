import {TitleTypes} from "./CoursesTypes.tsx";

export const CatalogTitle = () => {
    return (
        <div className="catalog-title-container">
            <div
                className="h-[99px] p-5 origin-top-left rotate-[-1.58deg] bg-[#334dea] rounded-[20px] justify-center items-center gap-2.5 inline-flex">
                <div className="text-center text-white text-5xl font-normal font-['Prosto One'] uppercase"> Каталог
                </div>
            </div>
            <div className="text-center text-white text-5xl font-normal font-['Prosto One'] uppercase">Курсов</div>
            <TitleTypes/>
        </div>
    );
};
