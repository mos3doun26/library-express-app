const User = require('../models/User')
const Book = require('../models/Book')

const borrowBookMiddleware = async (req, res, next) => {
    const { userId, bookId } = req.params;
    try {
        const user = await User.findById(userId);
        const book = await Book.findById(bookId);
        if (!user || !book) {
            req.borrowResult = { success: false, message: "Invalid user or book" };
            return next();
        }
        if (!book.isBorrowed && !user.borrowedBooks.includes(book._id)) {
            user.borrowedBooks.push(book._id);
            book.isBorrowed = true;
            await user.save();
            await book.save();
            req.borrowResult = { success: true };
        } else {
            req.borrowResult = { success: false, message: "Can't borrow this book" };
        }
        next();
    } catch (error) {
        req.borrowResult = { success: false, message: "Error occurred" };
        next();
    }
};

const backBookMiddleware = async (req, res, next) => {
    const { userId, bookId } = req.params;
    try {
        const user = await User.findById(userId);
        const book = await Book.findById(bookId);
        if (!user || !book) {
            req.backResult = { success: false, message: "Invalid user or book" };
            return next();
        }
        const bookIndex = user.borrowedBooks.indexOf(book._id);
        if (bookIndex !== -1) {
            user.borrowedBooks.splice(bookIndex, 1);
            book.isBorrowed = false;
            await user.save();
            await book.save();
            req.backResult = { success: true };
        } else {
            req.backResult = { success: false, message: "You don't have this book" };
        }
        next();
    } catch (error) {
        req.backResult = { success: false, message: "Error occurred" };
        next();
    }
};

module.exports = { borrowBookMiddleware, backBookMiddleware };