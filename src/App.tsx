import {Route, Routes} from "react-router-dom";
import Wrapper from "./web/Wrapper";
import {Layout} from "./web/Layuot/Layout.tsx";
import {MainPage} from "./web/Pages/MainPage/MainPage.tsx";
import {CoursesCatalogue} from "./web/Pages/CoursesCatalogue/CoursesCatalogue.tsx";
import LoginForm from "./web/Pages/Login/LoginForm.tsx";
import {RegistrationForm} from "./web/Pages/Registration/RegistrationForm.tsx";
import Admin from "./web/Pages/AdminPanel/Admin.tsx";
import Profile from "./web/Pages/Profile/Profile.tsx";
import CoursePage from "./web/Pages/CoursesCatalogue/CoursePage.tsx";
import Preloader from "./web/components/Preloader/Preloader.tsx";
import Documents from "./web/Pages/Documents/Documents.tsx";
import Basket from "./web/Pages/Basket/Basket.tsx";
import {ProtectedRoute} from "./web/Pages/ProtectedRoute.tsx";

function App() {
    return (
        <Wrapper>
            <Basket/>
            <Preloader/>
            <Routes>
                <Route
                    path={'/'}
                    element={<Layout/>}>
                    <Route
                        index
                        element={<MainPage/>}/>
                    <Route path={'/documents'}>
                        <Route
                            index
                            element={<Documents/>}/>
                    </Route>
                    {/*<Route path={'/policies'}>*/}
                    {/*    <Route*/}
                    {/*        index*/}
                    {/*        element={<Policies/>}/>*/}
                    {/*</Route>*/}
                    <Route
                        path={'/courses'}
                        element={<CoursesCatalogue/>}/>
                    <Route
                        path={'/courses/:id'}
                        element={<CoursePage/>}/>
                    <Route path={'/admin'}>
                        <Route index element={
                            <ProtectedRoute>
                                <Admin/>
                            </ProtectedRoute>
                        }/>
                    </Route>
                    <Route
                        path={'/user'}
                        element={<Profile/>}/>
                </Route>
                <Route
                    path={'/login'}
                    element={<LoginForm/>}/>
                <Route
                    path={'/registration'}
                    element={<RegistrationForm/>}/>
            </Routes>
        </Wrapper>
    )
}

export default App
