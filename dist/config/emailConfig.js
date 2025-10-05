"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransporter = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const createTransporter = (projectKey) => {
    // Construct env variable names dynamically
    const userEnv = `${projectKey.toUpperCase()}_EMAIL`;
    const passEnv = `${projectKey.toUpperCase()}_PASS`;
    const user = process.env[userEnv];
    const pass = process.env[passEnv];
    if (!user || !pass) {
        throw new Error(`Email credentials not found for project: ${projectKey}`);
    }
    return nodemailer_1.default.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for others
        auth: {
            user,
            pass,
        },
    });
};
exports.createTransporter = createTransporter;
// // Optional: verify transporter
// export const verifyTransporter = async (projectKey: string) => {
//   try {
//     const transporter = createTransporter(projectKey);
//     await transporter.verify();
//     console.log(`✅ SMTP Connected for ${projectKey}`);
//   } catch (err) {
//     console.error(`❌ SMTP Connection Failed for ${projectKey}:`, err);
//   }
// };
