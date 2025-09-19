import mongoose from "mongoose";

const connectMongoDB = async () => { 
    try {
        await mongoose.connect("mongodb+srv://nitinaswal2002:O8rNw6YmWRfPuQTb@fun.w4u1edx.mongodb.net/UrlShortner");
        console.log("MongoDB connected");
    } catch (error) {
        console.error("Error connecting to MongoDB: ", error);
    }
    }

    export default connectMongoDB;