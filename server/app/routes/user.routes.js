const express = require('express');
const router = express.Router();
const userMiddleware = require('../middlewares/user.middleware');
const userController = require('../controllers/user.controller');
const me = '/me';

router.get(me, userMiddleware.autenticateToken, userController.me);

router.post('', userController.registerUser);

module.exports = router;
