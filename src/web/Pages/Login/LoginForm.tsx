import React, {useContext} from "react";
import {Link} from "react-router-dom";
import "./LoginForm.css";
import {CloseButton} from "./CloseButton.tsx";

import {usePermission} from "../../../utils/usePermission.ts";
import {PreloaderContextType} from "../../../context/ModalContext/PreloaderContext.types.ts";
import {PreloaderContext} from "../../../context/ModalContext/PreloaderContext.tsx";
import {AuthContextType} from "../../../context/AuthContext/AuthContext.types.ts";
import {AuthContext} from "../../../context/AuthContext/AuthContext.tsx";
import {getUserProfile, login} from "../../../api/user.ts";


const LoginForm: React.FC = () => {
    const {handleSetLoading} = useContext(PreloaderContext) as PreloaderContextType
    const {permissionNavigate} = usePermission()
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const {handleSetAuth, setAuthUser} = useContext(AuthContext) as AuthContextType

    const handleSubmit = async () => {
        handleSetLoading()
        login(username, password).then((res) => {
            res.json().then((body) => {
                localStorage.setItem('access_token', body.access_token)
                handleSetAuth()
                getUserProfile().then(response => {
                    localStorage.setItem('user_permission', response.user.permission)
                    permissionNavigate(`/${response.user.permission}`, response.user.permission)
                    setAuthUser(response.user)
                })
            })
            handleSetLoading()
        })
    };

    return (
        <div className="login-modal">
            <div className="login-form">
                <CloseButton className={"auth-return-button"} to={'/'}/>
                <div className="login-title">
                    <img className="mobile w-[61.42px] h-16" src="/images/loginImageMobile.png" alt=""/>
                    <img className="desktop w-[115.17px] h-[120px]" src="/images/loginImageDesktop.png" alt=""/>
                    <div className={"login-enter"}>Вход в профиль</div>
                </div>
                <div className="inputs-wrapper">
                    <div className="input-block">
                        <div className="input-label">Email</div>
                        <input
                            className="input"
                            type="email"
                            placeholder="Введите ваш email"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}/>
                    </div>
                    <div className="input-block">
                        <div className="input-label">Пароль</div>
                        <input
                            className="input"
                            type="password"
                            placeholder="Введите ваш пароль"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}/>
                    </div>
                </div>
                <div className="flex flex-col gap-2 w-full">
                    <button className="recovery-btn">Забыли пароль</button>
                    <button className="enter-btn"
                            onClick={handleSubmit}
                    >Войти
                    </button>
                    <Link className={"w-full"} to={'/registration'}>
                        <button className="regisrt-btn">Зарегестрироваться</button>
                    </Link>
                </div>
            </div>
        </div>

    );
};

export default LoginForm;

