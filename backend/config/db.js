const mongoose = require('mongoose')

const connectDb = async()=>{
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/emern')
        console.log('database is connected')
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDb