import { ROLEID } from "../../constants/role-id"
import { request } from "../../utils/request"
import { authActions } from "./auth-actions"
import { cartActions } from "./cart-actions"
import { fetchUserCart } from "./cart-async"

export const authUser = (login, password) => async (dispatch) => {
    dispatch(authActions.authLoginStart())
    try {
        const users = await request(`/users?login=${login}`)

        if (users.length === 0) {
            throw new Error('Пользователь с таким логином не найден')
        }

        const user = users[0];

        if (user.password !== password) {
            throw new Error('Неверный пароль')
        }

        localStorage.setItem('user', JSON.stringify(user));
        dispatch(authActions.authLoginSuccess(user));

        await dispatch(fetchUserCart(user.id))

    } catch (error) {
        console.error('Auth error:', error); // для отладки
        dispatch(authActions.authLoginError(error.message))
    }
}

export const registerUser = (login, password) => async (dispatch) => {
    dispatch(authActions.authRegisterStart())

    try {
        const freeLogin = await request(`/users?login=${login}`)

        if (freeLogin.length > 0) {
            throw new Error('Логин уже занят')
        }

        const newUser = {
            login,
            password,
            role: ROLEID.USER,
            createdAt: new Date().toISOString()
        }

        const createdUser = await request('/users', "POST", newUser)

        localStorage.setItem('user', JSON.stringify(createdUser))

        dispatch(authActions.authRegisterSuccess(createdUser))

        dispatch(cartActions.setCart({
            items: [],
            totalPrice: 0,
            totalQuantity: 0,
            cartId: null,
            userId: createdUser.id
        }))

        return createdUser
    } catch (error) {
        const errorMessage = error.message || "Ошибка при регистрации"
        dispatch(authActions.authRegisterError(errorMessage))
        throw error
    }
}

export const logoutUser = () => async (dispatch) => {
    try {


        localStorage.removeItem('user');
        sessionStorage.removeItem('user');

        dispatch(cartActions.setCart({
            items: [],
            totalPrice: 0,
            totalQuantity: 0,
            cartId: null,
            userId: null
        }))

        dispatch(authActions.logout())

    } catch (error) {
        console.log(error);
    }
}


export const checkAuth = () => async (dispatch) => {
    const savedUser = localStorage.getItem('user') || sessionStorage.getItem('user')

    if (savedUser) {
        try {
            const user = JSON.parse(savedUser)
            dispatch(authActions.authLoginSuccess(user))

            await dispatch(fetchUserCart(user.id))
        } catch (error) {
            console.log(error);
        }
    }
}