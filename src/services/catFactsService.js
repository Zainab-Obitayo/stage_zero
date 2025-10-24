const axios = require('axios');

const fetchCatFact = async () => {
    try {
        const response = await axios.get('https://catfact.ninja/fact');
        return response.data.fact;
    } catch (error) {
        throw new Error('Unable to fetch cat fact');
    }
};

module.exports = { fetchCatFact };