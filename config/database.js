require('dotenv').config()
const url = process.env.DATABASE_URL
const mongoose = require('mongoose')

const connectDB =  ()=>{
    try {
		mongoose
			.connect(url, {
				dbName: "Mohamed",
			})
			.then(() => {
				console.log(`Connected to Database success`);
			})
			.catch(() => {
				console.error("Error connecting to db");
			});
	} catch (error) {
		console.error("Error connecting to db");
		process.exit(1);
	}
} 


module.exports = connectDB