import Profile from '../../entities/Profile';
import './TabBar.scss';
import menuIcon from "../../assets/icons/menuIcon.svg"
import basketIcon from "../../assets/icons/basketIcon.svg"
import profileIcon from "../../assets/icons/profileIcon.svg"
import { NavLink} from 'react-router-dom';
import {useAppSelector} from '../../shared/types';
import React from "react";

const TabBar: React.FC = () => {
    const cart = useAppSelector(state => state.cart);
    const totalCount = cart.products.map(p => p.count).reduce((a, b) => a + b, 0)


    const Links = [
        {svg: menuIcon, title: 'Меню', path: '/dashboard'},
        {svg: basketIcon, title: 'Корзина', path: '/basket', count: totalCount},
        {svg: profileIcon, title: 'Профиль', path: '/login/profile'},
    ]
    return (
        <aside className="tabbar">
            <Profile/>
            <ul className="tabbar__list">
                {Links.map((link, index) => (
                    <NavLink
                        className={({ isActive }) =>
                            `tabbar__list-link ${isActive ? 'tabbar__list-link--active' : ''}`
                        }
                        key={index}
                        to={link.path}
                    >
                        <img src={link.svg} alt=''/>
                        <span>{link.title} {link.count} </span>
                    </NavLink>
                ))}
            </ul>
        </aside>
    );
}
export default TabBar;