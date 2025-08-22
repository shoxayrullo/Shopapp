import'./NewOrder.scss'
import  png from '../../../assets/images/Group 18048.png'
import { Link } from 'react-router-dom';
const NewOrder: React.FC = () => {

    return (
        <>
        <div className="order">
            <div className="order_img">
            <img src={png} alt="" />
        </div>
        <p className="order_dscr">
            Ваш заказ успешно оформлен!
        </p>
        <Link to={('/dashboard')}>Сделать новый</Link>
        </div>
        

        </>
    );
};
export default NewOrder;