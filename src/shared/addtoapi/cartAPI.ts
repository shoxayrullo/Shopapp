// src/api/cartAPI.ts
import axios from "axios";
export const addCartToBackend = async (userId: number, products: { id: number; quantity: number }[]) => {
    const res = await axios.post("https://dummyjson.com/carts/add", {
        userId,
        products
    });
    return res.data;
};
