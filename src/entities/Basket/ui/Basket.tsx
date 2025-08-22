import {useAppDispatch, useAppSelector,} from "../../../shared/types";
import './Basket.scss'
import BasketCard from "../../BasketCard";
import {Link} from "react-router-dom";
import {LeftOutlined} from "@ant-design/icons";
import {clearProduct,} from "../../../features/Slices/ProductSlice";
import axios from "axios";
import React from "react";

const Basket: React.FC = () => {
    const dispatch = useAppDispatch();
    const cart = useAppSelector(state => state.cart);


    const handleOrder = async () => {
        try {
            const orderData = {
                userId: 1,
                products: cart.products.map((p) => ({
                    id: p.product.id,
                    quantity: p.count,
                })),
            };

            const { data } = await axios.post("https://dummyjson.com/carts/add", orderData, {
                headers: { "Content-Type": "application/json" },
            });

            console.log("Заказ успешно создан:", data);
            dispatch(clearProduct());
        } catch (error) {
            if (axios.isAxiosError(error)) {


                console.error("Ошибка оформления заказа:", error.response?.data || error.message);
            } else {
                console.error("Неизвестная ошибка:", error);
            }
        }
    };


    const totalPrice = cart.products
        .map(p => p.count * p.product.price)
        .reduce((a, b) => a + b, 0);

    return (
        <div className="cards">
            <h1>КОРЗИНА</h1>
            {cart.products.map(product => (
                <BasketCard
                    id={product.product.id}
                    key={product.product.id}
                    title={product.product.title}
                    image={product.product.thumbnail}
                    price={product.product.price}
                />
            ))}
            {totalPrice > 0 ? (
                <div className="card__summ">
                    <div className="rotate"></div>
                    <h3><span>Сумма товара:</span> <span>{(totalPrice).toFixed(2)}$</span></h3>
                    <div className="rotate"></div>
                    <p><span>Доставка :</span>
                        <span>{(totalPrice * 0.25 > 1000 ? 1000 : totalPrice * 0.25).toFixed(2)}$</span></p>
                    <div className="rotate"></div>
                    <h1><span>Общая сумма :</span> <span>{(totalPrice * 1.25).toFixed(2)}$</span></h1>
                    <div className="rotate"></div>
                    <Link to="/order" onClick={handleOrder}><span>Оформить</span></Link>
                </div>
            ) : (
                <div>
                    <h1>Вы ничего не выбрали</h1>
                    <p>вернуться <Link to="/dashboard"><LeftOutlined/></Link></p>
                </div>
            )}
        </div>
    );
};
export default Basket;