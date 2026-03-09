const express = require('express');
const router = express.Router();
const { authentication } = require('../controllers/auth.controller');
const login = '/login';

router.post(login, authentication);

module.exports = router;
