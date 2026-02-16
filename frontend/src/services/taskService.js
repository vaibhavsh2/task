import API from "./api";

export const getTasks = async () => {
    const response = await API.get("/tasks/");
    return response.data;
};

export const createTask = async (taskData) => {
    const response = await API.post("/tasks/", taskData);
    return response.data;
};

export const updateTask = async (id, updatedData) => {
    const response = await API.patch(`/tasks/${id}/`, updatedData);
    return response.data;
};
export const completeTask = async (id) => {
    const response = await API.patch(`/tasks/${id}/complete/`);
    return response.data;
};

