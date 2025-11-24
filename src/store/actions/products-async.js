import { request } from "../../utils/request"
import { productsActions } from "./products-actions"

export const fetchProducts = () => async (dispatch) => {
    dispatch(productsActions.fetchProductsStart)

    try {
        const products = await request('/products')
        dispatch(productsActions.fetchProductsSucces(products))

    } catch (error) {
        dispatch(productsActions.fetchProductsError(error.message))
    }
}

export const fetchCategories = () => async (dispatch) => {
    try {
        const categories = await request('/categories')
        dispatch(productsActions.fetchCategorySuccess(categories))
    } catch (error) {
        console.log(error);
    }
}