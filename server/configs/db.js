import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => console.log("Database Connected"));
    
    // Use backticks for template string
    await mongoose.connect(`${process.env.MONGODB_URI}/car-rental`);
    
  } catch (error) {
    console.log("Database connection error:", error.message);
  }
};

export default connectDB;
