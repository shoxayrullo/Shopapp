import { Outlet } from 'react-router-dom';
import decor from '../../../assets/images/login_decor.svg';
import './LoginPage.scss';
import '../../../shared/style/Form.scss';
const LoginPage: React.FC = () => {
    
    return (
        <div className="wrapper">
            <img src={decor} alt="" />

            <div className='vertical-divider'>
                
            </div>
            <Outlet />
        </div>
    );
}

export default LoginPage;