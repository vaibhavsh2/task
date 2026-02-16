import API from "./api";

export const registerUser = async (username, email, password) => {
    const response = await API.post("/register/", {
        username,
        email,
        password,
    });

    return response.data;
};

export const loginUser = async (username, password) => {
    const response = await API.post("/token/", {
        username,
        password,
    });

    return response.data;
};
