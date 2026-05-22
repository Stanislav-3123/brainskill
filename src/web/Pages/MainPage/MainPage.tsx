import './mainPage.css'
import {MainTitle} from "./blocks/MainTitle.tsx";
import {PopularCourses} from "./blocks/PopularCourses.tsx";
import {GoalsCourses} from "./blocks/GoalsCourses.tsx";
import {OurAdvantages} from "./OurAdvantages.tsx";
// import {ChoiceCourse} from "./ChoiceCourse.tsx";
import {WhyUs} from "./WhyUs.tsx";

export const MainPage = () => {
    return (
        <div className="main-page">
            <MainTitle/>
            <PopularCourses/>
            <GoalsCourses/>
            <OurAdvantages/>
            {/*<ChoiceCourse/>*/}
            <WhyUs/>
        </div>
    );
};
