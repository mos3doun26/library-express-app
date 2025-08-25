const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        default: 'user'
    },

    borrowedBooks: {
        type: Array,
        default: [{type: mongoose.Schema.Types.ObjectId, ref: 'Book'}]
    }

})

const User = mongoose.model("User", userSchema)


module.exports = User