const express = require('express')
const Book = require('../models/Book')
const User = require('../models/User')
const router = express.Router()
const {isAdmin, isAuthor} = require('../middlewares/userType')

// return books according to the user's role
router.get("/", async (req, res) => {
    const books = await Book.find({approved: true})
    res.send({
        message: "Success",
        data: books
    })
})

router.get("/:id", async(req, res) => {
    const _id = req.params.id
    const book = await Book.findOne({_id, approved: true})
    res.send({
        message: "Success",
        data: book
    })
})

router.post("/:userId", isAuthor, async(req, res) => {
    const author = await User.findOne({_id: req.params.userId})
    const book = await Book.create({...req.body, author: author._id})
    res.send({
        message: "Book is added successfully",
        data: book
    })

})

router.put("/:id", isAdmin, async (req, res) => {
    const newBook = await Book.findByIdAndUpdate(
        req.params.id,
        { ...req.body },
        { new: true, runValidators: true }
    )
    res.send({
        message: "Success Update",
        data: newBook
    })
})

router.delete("/:id", isAdmin, async (req, res) => {
    const book = await Book.deleteOne({_id: req.params.id})
    if (book === -1) {
        return res.status(404).send({ message: "Book not found" })
    }

    res.send({
        message: "The book has been deleted",
        data: book
    })
})


module.exports = router