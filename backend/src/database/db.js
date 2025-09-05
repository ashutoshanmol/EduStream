import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// Use MONGO_URI from .env
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error("❌ MongoDB URI not found in .env");
    process.exit(1); // Exit if no URI is provided
}

export const connectDB = async () => {
    try {
        console.log(`🔗 Connecting to MongoDB: ${MONGO_URI}`);
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("✅ MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error", error);
        process.exit(1); // Exit on connection error
    }
};
