const mongoose = require('mongoose');
// const URI = 'mongodb://127.0.0.1:27017/mern_admin';

const URI = process.env.MONGODB_URI;
console.log(URI);



const connectDb = async () => {
    try {
        console.log("new",URI)
        await mongoose.connect(URI);

        console.log("MongoDB connected", URI);
        
    } catch (error) {
        console.log("Error:", error.message);
        process.exit(0);
    }
}
module.exports = connectDb;