import mongoose from 'mongoose'
export const connectDB  = async () => {
    try{
          if(mongoose.connection.readyState === 0) {
            await mongoose.connect(process.env.MONGODB_URI, {
              useNewUrlParser: true,
              useUnifiedTopology: true,
            })
            console.log("db connected")
          }
    }catch(err) {
      console.error("❌ MongoDB connection error:", err);
      throw new Error("MongoDB connection failed");
    }
}
