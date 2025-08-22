import {useSelector} from 'react-redux';
import './Profile.scss';
import type {RootState} from '../../../app/store/store';

const Profile: React.FC = () => {
    const user = useSelector((state: RootState) => state.user);
    return (
        <div className="profile">
            <div className="profile__avatar">
                <img src={user.img} alt=""/>
            </div>
            <h2>{user.name}</h2>
            <a href="mailto:alaricode@ya.ru">
                {user.email}
            </a>
        </div>
    );
}
export default Profile;