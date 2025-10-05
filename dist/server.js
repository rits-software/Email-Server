"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const emailRoutes_1 = __importDefault(require("./routes/emailRoutes"));
// import { verifyTransporter } from "./config/emailConfig";
dotenv_1.default.config();
const app = (0, express_1.default)();
// security
app.use((0, helmet_1.default)());
const allowedOrigins = ["http://localhost:3001", "http://127.0.0.1:3001", "https://kumaranraja.in"];
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        if (!origin)
            return callback(null, true); // allow Postman or server-to-server
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true, // allows cookies / Authorization headers
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-api-key"], // ✅ include x-api-key
}));
// parse JSON
app.use(express_1.default.json());
// rate limit to prevent spam
app.use((0, express_rate_limit_1.default)({ windowMs: 60 * 1000, max: 10 }));
// routes
app.use("/api/contact", emailRoutes_1.default);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`📨 Contact Form Server running on port ${PORT}`));
