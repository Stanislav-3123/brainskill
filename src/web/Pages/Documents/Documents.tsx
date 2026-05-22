import './documents.css'
import {useEffect} from "react";
const Documents = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return (
        <div className="mt-[100px] flex flex-col gap-4 mb-[100px]">
            <div
                className="document-item">
                <div className="text-white text-base font-bold font-['Inter']">
                    <a
                        href="/files/Политика%20обработки%20персональных%20данных%20Овчаренко%20И.И..RTF" download="policies.RTF">
                        Политика индивидуального предпринимателя Овчаренко Ирины Ивановны
                        в отношении обработки персональных данных
                    </a></div>
            </div>
            <div
                className="document-item">
                <div className="text-white text-base font-bold font-['Inter']">
                    <a
                        href="/files/Публичная%20оферта%20Овчаренко%20И.И..docx" download="Публичная оферта.docx">
                        Публичная оферта на оказание информационно-консультационных услуг</a></div>
            </div>
        </div>
    );
};

export default Documents;