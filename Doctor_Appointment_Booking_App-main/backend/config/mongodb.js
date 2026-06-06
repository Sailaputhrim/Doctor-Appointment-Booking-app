import mongoose from "mongoose";

const connectDB = async () => {
    mongoose.connection.on('connected', () => console.log("Database Connected"))

    const rawUri = process.env.MONGODB_URI
    if (!rawUri) {
        throw new Error('MONGODB_URI is not configured in .env')
    }

    const mongodbUri = rawUri.trim().replace(/^['"]|['"]$/g, '')
    const dbName = process.env.MONGODB_DB ? process.env.MONGODB_DB.trim().replace(/^['"]|['"]$/g, '') : 'prescripto'

    await mongoose.connect(`${mongodbUri}/${dbName}`)
}

export default connectDB;

// Do not use '@' symbol in your database user's password else it will show an error.