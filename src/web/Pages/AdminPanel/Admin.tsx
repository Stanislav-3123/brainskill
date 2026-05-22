import {useState} from "react";
import {addNewCourse} from "../../../api/course.ts";
import './admin-page.css'


const Admin = () => {
    const [selectedFile, setSelectedFile] = useState<File>()
    const [courseName, setCourseName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');


    const handleFileChange = async (file: File) => {
        if (!file) return
        /*  const binary = await getBinaryFromFile(file)*/
        setSelectedFile(file)
    }

    const handleAddCourse = () => {
        addNewCourse(selectedFile as File, courseName, description, price)
    }
    const [courseId, setCourseId] = useState<string>("");
    const handleRemoveCourse =  (courseId: string) => {
        return fetch(`/api/course/${courseId}`, {
            method: "DELETE",
            headers: {
                accept: "application/json",
                'Content-Type': 'application/json',
            },
        });
    }

    return (
        <div className="admin-page">
            <div className="add-course-form">
                <div className="add-course-title">Информация о курсе</div>
                <input onChange={(e) => setCourseName(e.target.value)} type="text" placeholder="Название курса" required
                />
                <input onChange={(e) => setDescription(e.target.value)} type="text" placeholder="Описание" required
                />
                <input onChange={(e) => setPrice(e.target.value)} type="text" placeholder="Цена" required
                />
                <input type="file" id="avatar" name="avatar" accept=".pdf"
                       onChange={(event) => handleFileChange(event?.target?.files?.[0] as File)}
                />
                <button className="add-course-btn" onClick={handleAddCourse}>Добавить курс</button>
                <input onChange={(e) => setCourseId(e.target.value)} type="number"/>
                <button onClick={() => handleRemoveCourse(courseId)} className="add-course-btn bg-red-600">Delete course</button>
            </div>
        </div>
    );
};

export default Admin;

