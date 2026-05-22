import {ReactNode} from "react";

export type AuthContextType = {
    handleSetAuth: () => void
    isAuth: boolean
    permission: string
    setPermission: (value: string) => void
    user: UserType
    setAuthUser: (user: UserType) => void
}
export type UserType = {
    id: number
    name: string
    permission: string
    transactions: []
    username: string
}
export type ChildrenPropsType = {
    children: ReactNode
}
