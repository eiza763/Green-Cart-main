import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./configs/db.js";
import cors from "cors";
import userRouter from "./routes/userRoutes.js";
import sellerRouter from "./routes/sellerRoutes.js";
import connectCloudinary from "./configs/cloudinary.js";
import productRouter from "./routes/productRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import addressRouter from "./routes/addressRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import { stripeWebhooks } from "./controllers/orderController.js";

const app = express();

const port = process.env.PORT || 4000;
await connectDB();
await connectCloudinary();
app.post("/stripe", express.raw({ type: "application/json" }), stripeWebhooks);

const allowOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    // Deployed frontend URL(s); set FRONTEND_URL in the hosting env
    // (comma-separated for multiple, e.g. preview + production).
    ...(process.env.FRONTEND_URL
      ? process.env.FRONTEND_URL.split(",").map((o) => o.trim())
      : []),
]
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowOrigins, credentials: true }));

app.get("/", (req, res) => res.send("Api is working"));
app.use("/api/user", userRouter);
app.use("/api/seller", sellerRouter);
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);
app.listen(port, () =>
  console.log(`Server is running on http://localhost:${port}`)
);