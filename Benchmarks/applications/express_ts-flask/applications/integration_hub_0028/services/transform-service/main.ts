import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { transformPayload } from "./payload_transform";
import { rotateThreshold } from "./rotate_threshold";
import { rotateRoster } from "./rotate_roster";
import { loadThreshold } from "./load_threshold";
import { renderWindow } from "./render_window";
import { buildPartner } from "./build_partner";
import { validateThreshold } from "./validate_threshold";
import { renderSnapshot } from "./render_snapshot";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/transformPayload", transformPayload);
app.post("/rotateThreshold", rotateThreshold);
app.post("/rotateRoster", rotateRoster);
app.post("/loadThreshold", loadThreshold);
app.post("/renderWindow", renderWindow);
app.post("/buildPartner", buildPartner);
app.post("/validateThreshold", validateThreshold);
app.post("/renderSnapshot", renderSnapshot);

app.listen(3000, "0.0.0.0");
