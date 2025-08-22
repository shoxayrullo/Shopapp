import {Badge, Button, Card as AntCard, Space} from "antd";
import {MinusOutlined, PlusOutlined} from "@ant-design/icons";
import basket from "../../../assets/icons/basket.svg";
import "./Card.scss";
import {addToProduct, removeProduct,} from "../../../features/Slices/ProductSlice";
import {useAppDispatch, useAppSelector} from "../../../shared/types";
import {useNavigate} from "react-router-dom";
import React from "react";

const {Meta} = AntCard;

interface CardsProps {
    id: number;
    title: string;
    description: string;
    thumbnail: string;
    price: number;
}

const Card: React.FC<CardsProps> = ({title, description, thumbnail, price, id}) => {
    const navigate = useNavigate();
    const product = useAppSelector(state => state.cart.products.find(p => p.product.id === id))
    const dispatch = useAppDispatch()
    const addProductToCart = () => {
        dispatch(addToProduct({id, title, description, thumbnail, price}))
    }
    const removeProductToCart = () => {
        dispatch(removeProduct({id, title, description, thumbnail, price}))
    }
    return (
        <AntCard
            onClick={(e) => {
                const tagName = (e.target as HTMLElement).tagName.toLowerCase();
                if (tagName !== 'button' && tagName !== 'svg' && tagName !== 'path') {
                    navigate(`/dashboard/${id}`);
                }
            }
            }
            className="products__content-card"
            hoverable
            style={{width: '500px'}}
            cover={<img alt={title} src={thumbnail} style={{width: '100px', height: '140px'}}/>}>
      <span className="products__content-card-img-price">
        {price} <p>$</p>
      </span>
            <Badge
                count={product?.count}
                overflowCount={99}
                style={{marginTop: 17, marginRight: 20, fontSize: 10}}
                className="products__content-card-img-icon">
                <img src={basket} alt=""/>
            </Badge>
            <Meta
                title={<span className="products__content-card-title">{title}</span>}
                description={
                    <span className="products__content-card-description">{description}</span>
                }/>
            <Space.Compact className="buttons">
                <Button onClick={() => removeProductToCart()} icon={<MinusOutlined/>}/>
                <Button onClick={() => addProductToCart()} icon={<PlusOutlined/>}/>
            </Space.Compact>
        </AntCard>
    );
};
export default Card;