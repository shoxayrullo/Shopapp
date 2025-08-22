import {configureStore} from '@reduxjs/toolkit';
import cartReducer from '../../features/Slices/ProductSlice'
import userReducer from '../../features/Slices/UserSlice'

export const store = configureStore({
    reducer: {
        cart: cartReducer,
        user: userReducer,
    },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;