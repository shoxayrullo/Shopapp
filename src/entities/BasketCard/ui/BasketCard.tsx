import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../../shared/types";
import { Button } from "antd";
import { addToProduct, deleteProduct, removeProduct } from "../../../features/Slices/ProductSlice";
import React from "react";
interface BasketCardsProps {
    id: number;
    title: string;
    image: string;
    price: number;
}
const BasketCard: React.FC<BasketCardsProps> = (
    {
        id,
        image,
        price,
        title
    }
) => {
    const product = useAppSelector(state => state.cart.products.find(p => p.product.id === id))
    const dispatch = useAppDispatch()
    const addProductToCart = () => {
        dispatch(addToProduct({ id, title, image, price }))
    }
    const removeProductToCart = () => {
        dispatch(removeProduct({ id, title, image, price }))
    }
   const deleteProductToCard=()=>{
        dispatch(deleteProduct({ id, title, image, price }))
    }
    return (
        <>
            <div className="card">
                <div className="card__component" >
                    <div className="card__img">
                        <img src={product?.product.thumbnail} alt="" />
                    </div>
                    <div className="card__name">
                        <h3>{product?.product.title}</h3>
                        <p>{product?.product.price} $ </p>
                    </div>
                </div>
                <div className="card__component">
                    <div className="card__counter">
                        <Button onClick={() => removeProductToCart()} icon={<MinusOutlined />} />
                        <h1 className="card__counter-count">{product?.count}</h1>
                        <Button onClick={() => addProductToCart()} icon={<PlusOutlined />} />
                    </div>
                    <div className="card__delete">
                        <button onClick={()=>deleteProductToCard()}>+</button>
                    </div>
                </div>
            </div>
        </>
    );
};
export default BasketCard;