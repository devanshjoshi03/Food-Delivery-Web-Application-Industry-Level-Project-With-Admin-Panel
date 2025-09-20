import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./Routes/foodRoute.js"; 
import userRouter from './Routes/userRoute.js';
import 'dotenv/config'
import dotenv from "dotenv";
import cartRouter from "./Routes/cartRoute.js"
import orderRouter from "./Routes/orderRoute.js"

dotenv.config();

const app = express()
const port = 4000

app.use(express.json())
app.use(cors())

connectDB();

app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user" ,userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)

app.get("/" ,(req,res) => {
    res.send(" API Working")
})

app.listen(port , () => {
    console.log(`Server started on http://localhost:${port}`);
})



