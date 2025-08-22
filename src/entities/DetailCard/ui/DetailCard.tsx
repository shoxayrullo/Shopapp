import {Link, useParams} from "react-router-dom";
import basket from '../../../assets/icons/basket.svg';
import {LeftOutlined} from "@ant-design/icons";
import './DetailCard.scss';
import {useDispatch} from "react-redux";
import {addToProduct} from "../../../features/Slices/ProductSlice";
import {useQuery} from "@tanstack/react-query";
import type {IProduct} from "../../../shared/types";
import React from "react";
import axios from "axios";

const axiosProductById = async (id: string): Promise<IProduct> => {
    const { data } = await axios.get<IProduct>(`https://dummyjson.com/products/${id}`);

    return {
        id: data.id,
        title: data.title,
        description: data.description,
        price: data.price,
        thumbnail: data.thumbnail,
    };
};

const DetailCard: React.FC = () => {
    const {id} = useParams();
    const dispatch = useDispatch();
    const {data: product, isLoading, error} = useQuery<IProduct>({
        queryKey: ["product", id],
        queryFn: () => axiosProductById(id!),

    });
    if (isLoading) return <div>Загрузка...</div>;
    if (error || !product) return <div>Ошибка загрузки</div>;
    return (
        <section className="detail">
            <div className="detail__nav">
                <Link to="/dashboard"><LeftOutlined/></Link>
                <h1 className="detail__nav-title">{product.title}</h1>
                <button
                    className="detail__nav-button"
                    onClick={() =>
                        dispatch(
                            addToProduct({
                                id: product.id,
                                title: product.title,
                                image: product.thumbnail,
                                price: product.price,
                                description: product.description,
                            })
                        )
                    }
                >
          <span>
            <img src={basket} alt=""/> <p>В корзину</p>
          </span>
                </button>
            </div>
            <div className="detail__card">
                <div className="detail__card-img">
                    <img src={product.thumbnail} alt={product.title}/>
                </div>
                <div className="detail__card-about">
                    <h5>
                        цена <span>{product.price} $</span>
                    </h5>
                    <p>состав {product.description}</p>
                </div>
            </div>
        </section>
    );
};

export default DetailCard;
