const express = require('express');
const logger = require('./logger');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    logger.info('GET request received at /');
    res.send('Hello World from Winston logging app');
});

app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});
