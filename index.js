import express from 'express';
import dotenv from 'dotenv';
import productRouter from './server/routes/product.route.js';
import userRouter from './server/routes/user.route.js';
import orderRouter from './server/routes/order.route.js';
import { connectDb } from './configs/db.js';
dotenv.config();

const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.json("Hello World")
})
const PORT = process.env.PORT || 3000;
app.use("/api/products", productRouter); 
app.use("/api/users", userRouter);
app.use("/api/orders", orderRouter);
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDb()
})