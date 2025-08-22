import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import type {RootState} from '../../app/store/store'
import type {IProduct} from '../../shared/types'
import {addCartToBackend} from "../../shared/addtoapi/cartAPI.ts";

type ProductItem = {
    product: IProduct
    count: number
}

interface ICartStore {
    products: ProductItem[]
}

const initialState: ICartStore = {
    products: []
}
export const sendCart = createAsyncThunk(
    "cart/sendCart",
    async (userId: number, {getState}) => {
        const state = getState() as { cart: ICartStore };
        const formattedProducts = state.cart.products.map((p) => ({
            id: p.product.id,
            quantity: p.count
        }));
        return await addCartToBackend(userId, formattedProducts);
    }
);
export const counterSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToProduct: (state, {payload: product}) => {
            const productInStateIdx = state.products.findIndex(p => p.product.id === product.id)
            if (productInStateIdx === -1) {
                state.products.push({count: 1, product})
            } else {
                state.products[productInStateIdx].count += 1
            }
        },
        removeProduct: (state, {payload: product}) => {
            const idx = state.products.findIndex(p => p.product.id === product.id)
            if (idx !== -1) {
                const item = state.products[idx]
                if (item.count > 1) {
                    item.count -= 1
                } else {
                    state.products.splice(idx, 1)
                }
            }
        },
        deleteProduct: (state, {payload: product}) => {
            state.products = state.products.filter(p => p.product.id !== product.id)
        },
        clearProduct: (state) => {
            state.products = [];
        }
    },

})
export const selectCount = (state: RootState) => state.cart;
export const {addToProduct, removeProduct, deleteProduct, clearProduct} = counterSlice.actions
export default counterSlice.reducer