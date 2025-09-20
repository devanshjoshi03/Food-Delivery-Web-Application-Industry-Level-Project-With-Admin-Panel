import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect('mongodb+srv://Devansh-1:devansh2op@cluster0.czgbrec.mongodb.net/zomato-clone')
    .then(() => console.log("DB Connected"))
    .catch((err) => console.error("DB Connection Error:", err.message));
};
