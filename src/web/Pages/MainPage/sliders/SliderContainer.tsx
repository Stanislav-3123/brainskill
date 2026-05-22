

import {GoalsCoursesSliderItem} from "../blocks/GoalsCoursesSliderItem.tsx";
import {coursesGoals} from "../../../../consts/coursesTypes.ts";

export const SliderContainer = () => {
    return <div className="w-full h-fit justify-start items-start inline-flex overflow-y-hidden">
        <div className="flex flex-row gap-4 px-4">
            {coursesGoals.map(item => (
                <GoalsCoursesSliderItem
                    key={item.id}
                    title={item.title}
                    description={item.description}
                />
            ))}
        </div>
    </div>
}