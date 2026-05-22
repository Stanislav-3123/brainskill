import "./courses.css"
import {CoursesList} from "./blocks/CoursesList.tsx";
import {CatalogTitle} from "./blocks/CatalogTitle.tsx";

export const CoursesCatalogue = () => {
    return (
        <div className="courses-catalogue-page">
            <CatalogTitle/>
            <CoursesList/>
        </div>
    );
};
