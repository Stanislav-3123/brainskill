type ProfileTitlePropsType = {
    userName: string
    userEmail?: string
}
export const ProfileTitle = ({userName, userEmail}: ProfileTitlePropsType) => {
    return (
        <div className="profile-title-container">
            <img className="profile-img" src="/images/profileMobile.png" alt=""/>
            <div className="profile-title">
                <div className="profile-name">{userName}</div>
                <div className="profile-email">{userEmail}</div>
            </div>
        </div>
    );
};