const express=require("express");
const connectDB = require("./config/db");
const productRoutes=require("./routes/productRoutes");
const salesRoutes=require("./routes/salesRoutes");
const app=express();
const PORT = process.env.PORT || 5000;

connectDB();
app.use(express.json());
app.get('/',(req,res)=>
{
    res.send("Backend running fine!");
})
app.use('/api/products', productRoutes);
app.use('/api/sales', salesRoutes);
app.listen(PORT,()=>
{
    console.log(`server is running at ${PORT}`);
})

