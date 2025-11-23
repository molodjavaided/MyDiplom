import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './slices/cart-slice'
import productsReducer from './slices/products-slice'
// import { authReducer } from "./slices";

// export const store = configureStore({
//   reducer: {
//     authorization: authReducer,
//   },
// });

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
  }
})