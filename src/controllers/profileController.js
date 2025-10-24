const axios = require('axios');

const getProfile = async (req, res) => {
    try {
        const r = await axios.get('https://catfact.ninja/fact');
        const catFact = r.data && r.data.fact ? r.data.fact : 'Cats are mysterious.';

        return res.json({
            status: 'success',
            user: {
                name: 'Zainab Obitayo',
                github: 'Zainab-Obitayo',
                email: 'zainabobitayo@gmail.com',
                id: '1',
                cat_fact: catFact
            }
        });
    } catch (err) {
        console.error(err);
        return res.status(502).json({ status: 'error', message: 'Failed to fetch cat fact' });
    }
};

module.exports = {
    getProfile
};