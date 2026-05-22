import { Navigate } from "react-router-dom";
import { ReactNode } from "react";
import {usePermission} from "../../utils/usePermission.ts";

interface IProps {
    children: ReactNode;
}

export const ProtectedRoute = ({ children }: IProps) => {
    const {checkPermission} = usePermission()

    console.log('@@@@@@@@@',checkPermission())
    if (!localStorage.getItem('access_token') || !checkPermission()) {
        return <Navigate to="/" />;
    }

    return children;
};
