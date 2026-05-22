import React, {createContext, useState} from "react";
import {AuthContextType, ChildrenPropsType, UserType} from "./AuthContext.types.ts";

const AuthContext = createContext<AuthContextType | null>(null);

const AuthContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [isAuth, setIsAuth] = useState<boolean>(false)
    const [permission, setPermission] = useState<string>('')
    const [user, setUser] = useState<UserType>({
        id: 1,
        name: "string",
        permission: "string",
        transactions: [],
        username: "string"
    })
    const handleSetAuth = () => {
        setIsAuth(!isAuth)
    }
    const setAuthUser = (user: UserType) => {
        setUser(user)
    }
    return <AuthContext.Provider
        value={{
            isAuth,
            handleSetAuth,
            permission,
            setPermission,
            user,
            setAuthUser
        }}>
        {children}</AuthContext.Provider>;
}

export {AuthContext, AuthContextProvider}
