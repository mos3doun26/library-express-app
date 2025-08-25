const mongoose = require('mongoose')

const bookSchema = mongoose.Schema({
    title: { type: String, required: true },
    numOfPages: { type: Number, required: true },
    writeDate: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User'},
    isBorrowed: { type: Boolean, default: false },
    origin: { type: String, default: 'Library' },
    approved: {type: Boolean, default: false},
    history: { 
        type: Object, 
        default: function() {
            // If origin is not 'Library' (case-insensitive), use origin value
            const originValue = this.origin;
            if (typeof originValue === 'string' && originValue.toLowerCase() !== 'library') {
                return { origin: orgin._id, transictions: [] };
            }
            return { origin: "Library", transictions: [] };
        }
    }
})


const Book = mongoose.model("Book", bookSchema)


module.exports = Book