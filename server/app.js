const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const app = express();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

const api = '/api';
const auth = api + '/auth';
const user = api + '/users';

const authRouter = require('./app/routes/auth.routes');
const userRouter = require('./app/routes/user.routes');

app.use(auth, authRouter);
app.use(user, userRouter);

module.exports = app;
