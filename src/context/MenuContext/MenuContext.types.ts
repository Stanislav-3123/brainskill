import {ReactNode} from "react";

export type MenuContextType = {
    handleSetOpenMenu: () => void
    openMenu: boolean
}
export type ChildrenPropsType = {
    children: ReactNode
}
