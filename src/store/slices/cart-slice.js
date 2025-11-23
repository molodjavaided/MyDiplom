import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalPrice: 0,
    totalQuantity: 0
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // Добавление
        addToCart: (state, action) => {
            const { product, quantity = 1 } = action.payload
            const itemInCart = state.items.find(item => item.productId === product.id)

            if (itemInCart) {
                itemInCart.quantity += quantity
                itemInCart.totalPrice = itemInCart.quantity * itemInCart.price
            } else {
                state.items.push({
                    productId: product.id,
                    product: product,
                    quantity: quantity,
                    price: product.price,
                    totalPrice: product.price * quantity
                })
            }
            state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
            state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0)
        },
        // Удаление
        removeFromCart: (state, action) => {
            const productId = action.payload

            state.items = state.items.filter((item => item.productId !== productId))

            state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
            state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0)
        },

        updateQuantity: (state, action) => {
            const { productId, quantity } = action.payload
            const item = state.items.find(item => item.productId === productId)

            if (item && quantity > 0) {
                item.quantity = quantity
                item.totalPrice = item.price * quantity

                state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
                state.totalPrice = state.items.reduce((total, item) => total + item.totalPrice, 0)
            }
        },

        clearCart: (state) => {
            state.items = []
            state.totalPrice = 0
            state.totalQuantity = 0
        }
    }
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

export default cartSlice.reducer