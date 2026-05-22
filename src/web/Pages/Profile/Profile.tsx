import {useContext, useEffect, useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import './user-page.css'
import {AuthContext} from "../../../context/AuthContext/AuthContext.tsx";
import {AuthContextType, UserType} from "../../../context/AuthContext/AuthContext.types.ts";
import {logout} from "../../../api/user.ts";
import {ProfileTitle} from "./blocks/ProfileTitle.tsx";
import {UserData} from "./blocks/UserData.tsx";


// type TransactionType = {
//     course: { id: number, title: string, description: string, link: string }
//     user_price: number
// }

const Profile = () => {
    const [user, setUser] = useState<UserType>({
        id: 1,
        name: "string",
        permission: "string",
        transactions: [],
        username: "string"
    });
    const navigate = useNavigate();
    const {handleSetAuth} = useContext(AuthContext) as AuthContextType
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`/api/user/me`);
                setUser(response.data.result.user)
            } catch (error) {
                alert(error)
            }
        };
        console.log(12345)
        fetchData();
    }, []);

    const handleLogOut = () => {
        logout()
        handleSetAuth()
        navigate('/')
    }
    return (
        <div className="profile-page">
            <ProfileTitle userEmail={user.username} userName={user.name}/>
            <UserData user={user}/>
            <button className="profile-leave-btn" onClick={handleLogOut}>Выйти</button>
        </div>
    );
};

export default Profile;
