const express = require('express')
const bodyParser = require('body-parser')
const booksRouter = require('./router/books')
const authRouter = require('./router/auth')
const usersRouter = require('./router/users')
const connectDB = require('./config/database')


const app = express()
connectDB()

app.use(bodyParser.json())
app.use('/books', booksRouter)
app.use('/users', usersRouter)
app.use('/auth', authRouter)


app.listen(6000, () => console.log("server connected on 6000"))