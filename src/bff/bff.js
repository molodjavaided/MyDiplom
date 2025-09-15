import { getUser } from "./get-user";
import { addUser } from "./add-user";
import { createSession } from "react-router";

export const server = {
    async authorize(authorizeLogin, authorizePassword) {
        const user = await getUser(authorizeLogin);

    if (!user) {
        return {
            error: 'Такой пользователь не найдет',
            response: null,
        };
    }

    if (authorizePassword !== user.password)  {
        return {
            error: 'Неверный пароль',
            response: null,
        };
    }

    return {
        error: null,
        response: createSession(user.role_id),
    };
    },
    async register(registerLogin, registerPassword) {
        const user = await getUser(registerLogin);

    if (user) {
        return {
            error: 'Такой логин уже занят',
            response: null,
        };
    }

    await addUser(registerLogin, registerPassword)

    return {
        error: null,
        response: createSession(user.role_id),
    }
    }
};