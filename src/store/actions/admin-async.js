import { request } from "../../utils/request"
import { adminActions } from "./admin-actions";

export const addProductToServer = (product) => async (dispatch) => {
    try {
        const newProduct = await request('/products', 'POST', product);

        dispatch(adminActions.addProduct(newProduct));
        return newProduct

    } catch (error) {
        console.log(error);
    }
}

export const updateProductToServer = (product) => async (dispatch) => {
    try {
        const updateProduct = await request(`/products/${product.id}`, 'PUT', product)
        dispatch(adminActions.updateProduct(updateProduct))
        return updateProduct
    } catch (error) {
        console.log(error);
    }
}

export const deleteProductFromServer = (productId) => async (dispatch) => {
    try {
        await request(`/products/${productId}`, 'DELETE')
        dispatch(adminActions.deleteProduct(productId))
    } catch (error) {
        console.log(error);
    }
}