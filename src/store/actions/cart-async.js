import { request } from "../../utils/request";
import { cartActions } from "./cart-actions";

export const cartApi = {
    getCart: (userId) => request(`/carts?userId=${userId}`),

    createCart: (cartData) => request('/carts', "POST", cartData),

    updateCart: (cartId, cartData) => request(`/carts/${cartId}`, "PUT", cartData),

    deleteCart: (cartId) => request(`/carts/${cartId}`, "DELETE")
};

export const fetchUserCart = (userId) => async (dispatch) => {
    try {
        const carts = await cartApi.getCart(userId)

        if (carts.length > 0) {
            const serverCart = carts[0];
            const userCart = {
                items: serverCart.items || [],
                totalPrice: serverCart.totalPrice || 0,
                totalQuantity: serverCart.totalQuantity || 0,
                cartId: serverCart.id,
                userId: serverCart.userId
            }

            dispatch(cartActions.setCart(userCart));
        } else {
            dispatch(cartActions.setCart({
                items: [],
                totalPrice: 0,
                totalQuantity: 0,
                cartId: null,
                userId
            }));
        }

    } catch (error) {
        console.log(error);
        throw error
    }
}

export const saveCartToServer = async (cartData) => {
    try {
        if (cartData.cartId) {
            const response = await cartApi.updateCart(cartData.cartId, cartData);
            return response;
        } else {
            const response = await cartApi.createCart({
                ...cartData,
                updatedAt: new Date().toISOString()
            });
            return response;
        }
    } catch (error) {
        console.error("Ошибка при сохранении корзины:", error);
        throw error;
    }
};

export const clearServerCart = (cartId) => async () => {
    try {
        if (cartId) {
            await cartApi.deleteCart(cartId)
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}