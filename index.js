require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

const logger = require('./middlewares/logger');
app.use(logger);

const turnosRouter = require('./routes/turnos.router');
app.use('/turnos', turnosRouter);

const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

app.listen(process.env.PORT, ()=>{
    console.log(`Servidor corriendo en el puerto ${process.env.PORT}`);
});