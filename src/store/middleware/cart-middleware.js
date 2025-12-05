import { saveCartToServer } from "../actions/cart-async";
import { cartActions } from "../actions/cart-actions";

export const cartMiddleware = store => next => action => {
    const result = next(action);

    const cartActionTypes = [
        "ADD_TO_CART",
        "REMOVE_FROM_CART",
        "UPDATE_QUANTITY",
        "CLEAR_CART",
    ];

    if (cartActionTypes.includes(action.type)) {
        const state = store.getState();
        const { auth: { user }, cart } = state;

        if (user && cart.userId) {
            setTimeout(() => {
                saveCartToServer(cart)
                    .then(savedCart => {
                        console.log("Корзина сохранена на сервере:", savedCart);

                        if (savedCart && savedCart.id && savedCart.id !== cart.cartId) {
                            store.dispatch(cartActions.setCartUser(cart.userId, savedCart.id));
                        }
                    })
                    .catch(error => {
                        console.error("Ошибка сохранения корзины:", error);
                    });
            }, 0);
        }
    }

    return result;
};