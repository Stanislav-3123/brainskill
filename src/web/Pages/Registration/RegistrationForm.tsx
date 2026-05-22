import './registration.css'
import {CloseButton} from "../Login/CloseButton.tsx";
import {ReturnButton} from "../Login/ReturnButton.tsx";
import React, {useContext, useState} from "react";
import {AuthContext} from "../../../context/AuthContext/AuthContext.tsx";
import {PreloaderContext} from "../../../context/ModalContext/PreloaderContext.tsx";
import {AuthContextType} from "../../../context/AuthContext/AuthContext.types.ts";
import {PreloaderContextType} from "../../../context/ModalContext/PreloaderContext.types.ts";
import {getUserProfile, login, recoveryPassword, registration} from "../../../api/user.ts";
import {Link, useNavigate} from "react-router-dom";

export const RegistrationForm = () => {
    const navigate = useNavigate();
    const {handleSetAuth} = useContext(AuthContext) as AuthContextType
    const {handleSetLoading} = useContext(PreloaderContext) as PreloaderContextType
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [checkPassword, setCheckPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [alreadyExists, setAlreadyExists] = useState<boolean>(false);
    const handleRecovery = () => {
        handleSetLoading()
        recoveryPassword(email).then(res => {
            if (res.ok) {
                alert(`Пароль отправлен на ${email}`)
                setAlreadyExists(false)
            } else if (res.status !== 200) {
                alert("Сервис не доступен, попробуйте позже")
            }
        })
        handleSetLoading()
    }
    const handleSubmit = (event: React.FormEvent) => {
        handleSetLoading()
        event.preventDefault();
        if (!username || !email || !password) {
            setError('Все поля должны быть заполнены');
            handleSetLoading()
            return;
        }
        setError(null);
        if (password === checkPassword) {
            registration(username, password, email).then(res => {
                if (res.ok) {
                    login(email, password).then((res) => {
                            res.json().then((body) => {
                                localStorage.setItem('access_token', body.access_token)
                                handleSetAuth()
                                getUserProfile().then(response => {
                                    localStorage.setItem('user_permission', response.user.permission)
                                })
                            })
                        }
                    ).then(() => navigate('/user'))
                    handleSetLoading()
                } else if (res.status === 400) {
                    handleSetLoading()
                    setAlreadyExists(true)
                } else if (res.status === 500) {
                    handleSetLoading()
                    alert("Сервис временно недоступен, попробуйте позже.")
                }
            })
        } else if (password !== checkPassword) {
            alert("Пароли не совпадают")
        }
    };
    return (
        <div className="login-modal">
            <div className="login-form">
                <CloseButton to={"/"} className={"close-btn"}/>
                <ReturnButton to={"/login"} className={"return-btn"}/>
                <div className="login-title">
                    <img src="/images/registrationMobile.png" alt=""/>
                    <div className="login-title-text">
                        регистрация
                    </div>
                </div>
                <form className={"w-full flex flex-col gap-6"} onSubmit={handleSubmit}>
                    <div className="register-input-block">
                        <div className="register-input-label">Имя</div>
                        <input
                            className={"register-input"}
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="register-input-block">
                        <div className="register-input-label">Email</div>
                        <input
                            className={"register-input"}
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className={"flex flex-col gap-4"}>
                        <div className="register-input-block">
                            <div className="register-input-label">Пароль</div>
                            <input
                                className={"register-input"}
                                autoComplete="new-password"
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="register-input-block">
                            <div className="register-input-label">Повтор пароля</div>
                            <input
                                className={"register-input"}
                                autoComplete="new-password"
                                type="password"
                                id="password"
                                value={checkPassword}
                                onChange={(e) => setCheckPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    {error && <p style={{color: 'red'}}>{error}</p>}

                    {alreadyExists ? <div className="flex flex-col gap-2">
                        <h3 className="text-red-600 p-2 text-lg">Пользователь уже существует, восстановить пароль?</h3>
                        <button onClick={handleRecovery}
                                className="register-enter-btn">Восстановить
                        </button>
                        <button onClick={() => setAlreadyExists(false)} className="register-regisrt-btn">Отмена</button>
                    </div> : <div className="flex flex-col gap-2">
                        <button className={"register-enter-btn"}>Зарегистрироваться</button>
                    </div>}
                </form>
                <Link to={"/documents"} className="atention">Нажимая на кнопку, я принимаю оферту и соглашаюсь на
                    обработкуперсональных
                    данных
                </Link>
            </div>
        </div>
    );
};
