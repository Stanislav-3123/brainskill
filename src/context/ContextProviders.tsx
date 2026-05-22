import React from "react";
import {AuthContextProvider} from "./AuthContext/AuthContext.tsx";
import {MenuContextProvider} from "./MenuContext/MenuContext.tsx";
import {CourseContextProvider} from "./CourseContext/CourseContext.tsx";
import {PreloaderContextProvider} from "./ModalContext/PreloaderContext.tsx";
import {BasketContextProvider} from "./BasketContext/BasketContext.tsx";

type ContextProvidersPropsType = {
    children: React.ReactNode
}
export const ContextProviders = ({children}: ContextProvidersPropsType) => {
    return <>
        <PreloaderContextProvider>

            <MenuContextProvider>
                <CourseContextProvider>
                    <AuthContextProvider>
                        <BasketContextProvider>
                            {children}
                        </BasketContextProvider>
                    </AuthContextProvider>
                </CourseContextProvider>
            </MenuContextProvider>
        </PreloaderContextProvider>
    </>
}