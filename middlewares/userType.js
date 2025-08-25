const User = require('../models/User')

const isAdmin = async(req, res, next) => {
    const user = await isUser(req.params.userId, res)
    if (user.role !== 'admin') {
        return res.status(403).send({ message: "Access denied. Admins only." });
    }
    next();
}

const isAuthor = async (req, res, next) => {
    const user = await isUser(req.params.userId, res)
    if (user.role !== 'author') {
        return res.status(403).send({ message: "Access denied. Authors only." });
    }
    next();
}

async function isUser(userId, res){
    const user = await User.findOne({_id: userId})
    if(user === null){
        return res.status(404).send({ message: "Not a user" });
    }
    return user
}


module.exports = { isAdmin, isAuthor, isUser }