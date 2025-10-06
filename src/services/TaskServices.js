import { fetchData } from "../utilities/request";
const BASE_URL = 'http://127.0.0.1:8000/api';


export const getTasks = async () => {
    return await fetchData(BASE_URL + '/data', null, '', 'GET');
}

export const createTask = async (task) => {
    return await fetchData(BASE_URL + '/data', task, '', 'POST');
}

export const updateTask = async (id, task) => {
    return await fetchData(BASE_URL + '/data', task, `/${id}`, 'PUT');
}

export const deleteTask = async (id) => {
    return await fetchData(BASE_URL + '/data', null, `/${id}`, 'DELETE');
}