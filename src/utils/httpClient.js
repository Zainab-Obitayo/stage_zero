const axios = require('axios');

const httpClient = axios.create({
    baseURL: 'https://catfact.ninja',
    timeout: 5000,
});

const get = async (url) => {
    try {
        const response = await httpClient.get(url);
        return response.data;
    } catch (error) {
        throw new Error(`HTTP GET request failed: ${error.message}`);
    }
};

module.exports = {
    get,
};