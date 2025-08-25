const express = require('express')
const User = require('../models/User')
const Book = require('../models/Book')
const {borrowBookMiddleware, backBookMiddleware} = require('../middlewares/bookValidate')
const authenticate = require('../middlewares/authenticate')
const {isAdmin, isUser} = require('../middlewares/userType')
const router = express.Router()


router.get('/', authenticate, async (req, res) => {
    const users = await User.find()
    res.send({
        message: 'users retrieved success',
        data: users
    })
})


// avaliable books according to user's role
router.get('/:userId/books', async (req, res)=>{
    const user = await isUser(req.params.userId)
    let books
    if(user.role === 'admin'){
        books = await Book.find()
    } else if (user.role === 'author') {
        books = await Book.find({
            $or: [
                { approved: true },
                { author: user._id }
            ]
        })
    } else { // user
        books = await Book.find({approved: true})
    }

    res.send({
        message: "Success",
        code:200,
        data: books
    })
})


// borrow book
router.post('/:userId/borrow/:bookId', borrowBookMiddleware, (req, res) => {
    if (req.borrowResult.success) {
        res.send({
            message: "Book is borrowed successfully",
            code: 200
        });
    } else {
        res.send({
            message: req.borrowResult.message || "Can't borrow this book",
            code: 404
        });
    }
});

// back book
router.post('/:userId/back/:bookId', backBookMiddleware, (req, res) => {
    if (req.backResult.success) {
        res.send({
            message: "Book is backed successfully",
            code: 200
        });
    } else {
        res.send({
            message: req.backResult.message || "You don't have this book",
            code: 404
        });
    }
});

// Admin approve a book
router.post('/:userId/approve/:bookId', isAdmin, async (req, res) => {
    const book = await Book.findByIdAndUpdate(
        req.params.bookId,
        { approved: true },
        { new: true, runValidators: true }
    )
    if (!book) {
        return res.status(404).send({ message: "Book not found" })
    }
    res.send({
        message: "Book approved successfully",
        data: book
    })
})

module.exports = router