const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const { login, logout, check } = require('../controllers/auth.controller');

router.post('/login', login);

router.post('/logout', logout);

router.get('/check', authMiddleware.requireAuth, check);

module.exports = router;
