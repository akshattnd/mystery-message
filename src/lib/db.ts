import mongoose, { mongoosePopulatedDocumentMarker } from "mongoose"

export const dbConnect = async () => {
    try {
        if (mongoose.connection.readyState === 1) {
            console.log('Already connected to the database!');
            return
        }
        await mongoose.connect(process.env.MONGO_URI!)
        console.log("Database connected!")

    } catch (error) {
        console.error('Database connection failed:', error)
        process.exit(1)

    }
}
