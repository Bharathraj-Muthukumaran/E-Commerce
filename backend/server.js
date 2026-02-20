import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'

// App Config
const app = express()
const port = process.env.PORT || 4000

// Initialize synchronous configs
connectCloudinary()

// Standard Middlewares
app.use(express.json())
app.use(cors())

// SERVERLESS GATEWAY: Force DB connection before ANY route executes
app.use(async (req, res, next) => {
    try {
        await connectDB(); 
        next();
    } catch (error) {
        console.error("Database gateway connection failed:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Fatal Error: Database connection failed before routing." 
        });
    }
});

// API Endpoints
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

app.get('/', (req, res) => {
    res.send("API Working")
})

// Local Development Fallback
// Vercel ignores this, but you need it to test on your local machine.
if (process.env.NODE_ENV !== 'production') {
    app.listen(port, () => console.log('Server started on PORT : ' + port))
}

// CRITICAL FOR VERCEL: Export the Express instance
export default app;