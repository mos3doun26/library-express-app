const express = require('express');
const User  = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authValidate = require('../middlewares/authValidate');
const authRouter = express.Router()
const mongoose = require('mongoose')
require('dotenv').config()

authRouter.post('/login', authValidate, async (req, res) => {
    const errors = {}
    const { email, password } = req.body;

    const existUser = await User.findOne({email})
    if (!existUser) {
        errors.email = 'email is incorrect'
        res.send({
            message: 'invalid credentials',
            errors,
            code: 404
        })
    }
    const hashedPasswordCheck = bcrypt.compareSync(password, existUser.password);
    if (!hashedPasswordCheck) {
        errors.password = 'password is incorrect'
        res.send({
            message: 'invalid credentials',
            errors,
            code: 404
        })
    }
    const token = jwt.sign({ ...existUser }, 'summertraining');
    res.send({
        message: 'logged in success',
        token
    })
})

authRouter.post('/register', authValidate, async(req, res) => {
    const { email, password, role } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10)
    const newUser = await User.create({ email, password: hashedPassword, borrowedBooks: [],  role: role || 'user' });
    res.send({
        message: 'user registered',
        user: newUser
    })
})

module.exports = authRouter