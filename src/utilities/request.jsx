import axios from 'axios';
export const fetchData = async (url, data, parameter, method) => {
    try {
        const response = await axios({
            method: method,
            url: url + parameter,
            data: data
        });
        return response.data;
    }
    catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}
