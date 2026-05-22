import {ContactFormTitle} from "./ContactFormTitle.tsx";
import {sendMessage} from "../../../../api/user.ts";
import {useContext, useState} from "react";
import {PreloaderContext} from "../../../../context/ModalContext/PreloaderContext.tsx";
import {PreloaderContextType} from "../../../../context/ModalContext/PreloaderContext.types.ts";

export const ContactForm = () => {
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [message, setMessage] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState(false);
    const {handleSetLoading} = useContext(PreloaderContext) as PreloaderContextType
    const handleSendMessage = () => {
        if (!agreed || email === "" || phone === "" || message === "" || username === "") {
            setError(true)
            return
        } else if (agreed && email != "" && phone != "" && email != "" && phone != "" && email != "") {
            handleSetLoading()
            sendMessage(username, phone, email, message).then(
                (response) => {
                    if (response.status === 200) {
                        handleSetLoading()
                        alert("Ваше сообщение отправлено");
                        setEmail("")
                        setUsername("")
                        setPhone("")
                        setMessage("")
                        setAgreed(false)
                        return
                    }
                }
            )
        }

    }
    return <div className="contact-form-container">
        <ContactFormTitle/>
        <form className="contact-form">
            <div className="flex flex-col gap-4">
                <div className="contact-form-fields">
                    <input
                        value={username}
                        onChange={(e) => {
                            setUsername(e.target.value)
                            setError(false)
                        }}
                        required
                        placeholder="Имя"
                        className={error ? "error-contact-form-input" : "contact-form-input"}
                        type="text"/>
                    <input
                        required
                        value={email}
                        onChange={(e) => {
                            setError(false)
                            setEmail(e.target.value)
                        }}
                        placeholder="Email"
                        className={error ? "error-contact-form-input" : "contact-form-input"}
                        type="email"/>
                    <input
                        required
                        value={phone}
                        onChange={(e) => {
                            setError(false)
                            setPhone(e.target.value)
                        }}
                        placeholder="Телефон"
                        className={error ? "error-contact-form-input" : "contact-form-input"}
                        type="tel"/>
                </div>
                <textarea
                    required
                    value={message}
                    onChange={(e) => {
                        setError(false)
                        setMessage(e.target.value)
                    }}
                    placeholder="Сообщение"
                    className={error ? "error-contact-form-input h-[126px] w-full" : "contact-form-input h-[126px] w-full"}></textarea>
            </div>
            <div className="button-and-checkbox">
                {error ? <span className={"text-red-600"}>Обязательное обязательно</span> : null}
                <div
                    className={error ? "checkbox-container border-red-400" : "checkbox-container"}>

                    <input
                        required
                        checked={agreed}
                        onChange={(e) => {
                            setError(false)
                            setAgreed(e.target.checked)
                        }}
                        type="checkbox"/>
                    Даю согласие на обработку <a  href="/files/Политика%20обработки%20персональных%20данных%20Овчаренко%20И.И..RTF" download="Политика обработки персональных данных.RTF" className="underline cursor-pointer">персональных
                    данных</a>
                </div>
                <div
                    onClick={handleSendMessage}
                    className="submit-button">Отправить
                </div>

            </div>
        </form>
    </div>
}