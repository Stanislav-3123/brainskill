import {Stars} from "./Stars.tsx";
import {ILove} from "./ILove.tsx";

export const MainTitle = () => {
    return <div className="main-title sm:bg-bgIcon bg-bgMobileIcon bg-center sm:bg-cover sm:bg-[top_-220px_right_-175px]">
        <div className="mobile">
            <div className="blue-span-up">Сделайте</div>
            <div>первый <br/> шаг <br/> навстречу</div>
            <div className="blue-span-down">новым <br/> знаниям</div>
        </div>
        <div className="desktop flex-col">
            <div className="flex flex-row">
                <div className="blue-span-up">Сделайте</div>
                <div>первый</div>
            </div>
            <div> шаг навстречу</div>
            <div className="blue-span-down">новым знаниям</div>
        </div>
        <Stars/>
        <ILove/>
    </div>
}