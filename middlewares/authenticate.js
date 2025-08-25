const jwt = require("jsonwebtoken");
require('dotenv').config()

const authenticate = (req, res, next) => {
    let token = req.headers.authorization;
    if (token) {
        token = token.split(' ')[1] // to split 'Bear" and get only token
        const { email, id } = jwt.verify(token, 'summertraining')
        req.user = { email, id }
        next()
    } else {
        res.send({
            message: 'unauthenticated',
            code: 401,
        })
    }
}

module.exports = authenticate