import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import contactRoutes from "./routes/emailRoutes";
// import { verifyTransporter } from "./config/emailConfig";

dotenv.config();
const app = express();

// security
app.use(helmet());

const allowedOrigins = ["http://localhost:3001", "http://127.0.0.1:3001","https://kumaranraja.in"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow Postman or server-to-server
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true, // allows cookies / Authorization headers
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-api-key"], // ✅ include x-api-key
  })
);

// parse JSON
app.use(express.json());

// rate limit to prevent spam
app.use(rateLimit({ windowMs: 60 * 1000, max: 10 }));

// routes
app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`📨 Contact Form Server running on port ${PORT}`));
