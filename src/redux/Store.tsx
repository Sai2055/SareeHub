import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
    reducer:{
        products: ProductReducer,
        categories : CategoryReducer,
    }
})