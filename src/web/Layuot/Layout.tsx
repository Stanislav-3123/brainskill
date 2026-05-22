import {Outlet} from 'react-router-dom'
import Header from "./Header/Header.tsx";
import {ContactForm} from "../Pages/MainPage/blocks/ContactForm.tsx";
import {Footer} from "./Footer.tsx";

export const Layout = () => {
    return (
        <div className="w-full sm:flex sm:flex-col items-center">
            <Header/>
            <Outlet/>
            <ContactForm/>
            <Footer/>
        </div>
    )
}