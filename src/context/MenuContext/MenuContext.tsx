import React, {createContext, useState} from "react";
import {ChildrenPropsType, MenuContextType} from "./MenuContext.types.ts";

const MenuContext = createContext<MenuContextType | null>(null);

const MenuContextProvider: React.FC<{ children: React.ReactNode }> = ({children}: ChildrenPropsType) => {
    const [openMenu, setMenu] = useState<boolean>(false);
    const handleSetOpenMenu = () => {
        setMenu(prevState => !prevState);
    }
    return <MenuContext.Provider
        value={{
            handleSetOpenMenu,
            openMenu
        }}>
        {children}</MenuContext.Provider>;
}

export {MenuContext, MenuContextProvider}
