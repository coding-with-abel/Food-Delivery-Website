import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://abeldev:Abel_200726@cluster0.yuxmycm.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}