const express = require('express');
const profilesRouter = require('./routes/profiles');
const app = express();

app.use(express.json());
app.use('/', profilesRouter);

// simple error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ status: 'error', message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));

module.exports = app;