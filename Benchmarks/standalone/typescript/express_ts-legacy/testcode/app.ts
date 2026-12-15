import express from "express";
import cookieParser from "cookie-parser";
import multer from "multer";
import session from "express-session";
import router from "./routes";

const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret) { throw new Error("SESSION_SECRET is not set"); }
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(cookieParser());
app.use(multer().any());
app.use(session({ secret: sessionSecret, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
app.use(router);

export default app;
