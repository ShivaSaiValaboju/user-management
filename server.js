const express = require('express');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');
const { errorHandler } = require('./middlewares/errorMiddleware');
const logger = require('./utils/logger');

const app = express();
app.use(bodyParser.json());

app.use((req, res, next) => {
  logger.info(`API Call: ${req.method} ${req.url}`);
  next();
});

app.use('/', userRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});