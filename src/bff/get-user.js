import { getUsers } from "./get-users";

export const user = (loginToFind) => {
    const users = getUsers();

    return users.find(({ login }) => login === loginToFind);
};
