

import {allCoursesLinks, allCoursesLinksRevers} from "../../../../consts/coursesTypes.ts";
import {CourseLink} from "./CourseLink.tsx";


export const TitleTypes = () => {
    return <div className="title_links_container_main">
        <div className="items-wrap">
            <div className="items marquee">
                {allCoursesLinks.map(c => (
                    <CourseLink title={c.title} key={c.id}/>
                ))}

            </div>
            <div aria-hidden="true" className="items marquee">
                {allCoursesLinks.map(c => (
                    <CourseLink title={c.title} key={c.id}/>
                ))}
            </div>
        </div>
        <div className="items-wrap">
            <div className="items marquee reverce">
                {allCoursesLinksRevers.map(c => (
                    <CourseLink title={c.title} key={c.id}/>
                ))}
            </div>
            <div aria-hidden="true" className="items marquee reverce">
                {allCoursesLinksRevers.map(c => (
                    <CourseLink title={c.title} key={c.id}/>
                ))}
            </div>
        </div>
    </div>
}
