import mongoose from "mongoose";

const connectDB = async() => {
    
    try {
       const uri = 'mongodb://127.0.0.1:27017/bookReviewApp'
       const result = await mongoose.connect(uri, {
           serverSelectionTimeoutMS: 30000
       })
        console.log(result.models);
        console.log(`DB connected successfully 🚀`);
        
        
 } catch (error) {
    console.log(`fail to connect DB `);
    
 }
}
export default connectDB