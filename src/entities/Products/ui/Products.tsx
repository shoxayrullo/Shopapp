import Card from "../../Card";
import NavBar from "../../NavBar";
import './Products.scss';
import type {IProduct} from "../../../shared/types";
import {useQuery} from "@tanstack/react-query";
import {useState,} from "react";
import {Pagination} from "antd";
import React from "react";
import AddNewProduct from "../../AddNewProduct";
import axios from "axios";

export interface Props {
    handleCountChange: (id: number, newCount: number) => void;
}


const Products: React.FC<Props> = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [sortOption, setSortOption] = useState<"title" | "price">("price");
    const productsPerPage = 10;
    const {data: products, isLoading, error,} =
        useQuery({
            queryKey: ["products", sortOption, sortOrder, currentPage],
            queryFn: async () => {
                const skip = (currentPage - 1) * productsPerPage;
                const {data} = await axios.get<{
                    products: IProduct[];
                    total: number;
                }>("https://dummyjson.com/products", {
                    params: {
                        limit: productsPerPage,
                        skip,
                        sortBy: sortOption,
                        order: sortOrder,
                    },
                });
                return {
                    products: data.products.map((item: IProduct) => ({
                        id: item.id,
                        title: item.title,
                        description: item.description,
                        thumbnail: item.thumbnail,
                        price: item.price,
                    })),
                    total: data.total,
                }
            },
        });

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({top: 0, behavior: "smooth"});
    };
    const handleSortChange = (value: string) => {
        setCurrentPage(1);
        switch (value) {
            case "priceasc":
                setSortOption("price");
                setSortOrder("asc");
                break;
            case "pricedesc":
                setSortOption("price");
                setSortOrder("desc");
                break;
            case "titleasc":
                setSortOption("title");
                setSortOrder("asc");
                break;
            case "titledesc":
                setSortOption("title");
                setSortOrder("desc");
                break;
            default:
                setSortOption("price");
                setSortOrder("asc");
        }
    };
    if (isLoading) return <div>Загрузка...</div>;
    if (error || !products) return <div>Ошибка загрузки</div>;
    const totalProducts = products.total;
    return (
        <section className="products">

            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <NavBar handleSortChange={handleSortChange}/>
                <AddNewProduct
                    sortOption={sortOption}
                    sortOrder={sortOrder}
                    currentPage={currentPage}
                />
            </div>

            <div className="products__content">
                {products.products?.map((product => (
                    <Card
                        key={product.id}
                        id={product.id}
                        title={product.title}
                        description={product.description}
                        thumbnail={product?.thumbnail}
                        price={product.price}
                    />
                )))}
            </div>
            <Pagination
                style={{
                    marginTop: "30px",
                    marginBottom: "30px",
                    width: "400px",
                    display: "flex",
                    justifyContent: "center",
                    gap: "20px",
                    fontWeight: "700",
                    fontSize: "20px"
                }}
                defaultCurrent={currentPage}
                total={totalProducts}
                onChange={handlePageChange}
                showSizeChanger={false}
            />
        </section>
    );
};

export default Products;
