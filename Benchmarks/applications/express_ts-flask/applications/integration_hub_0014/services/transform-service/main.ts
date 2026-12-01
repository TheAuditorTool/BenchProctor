import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { transformPayload } from "./payload_transform";
import { summarizeThreshold } from "./summarize_threshold";
import { validateWebhook } from "./validate_webhook";
import { buildWindow } from "./build_window";
import { prunePartner } from "./prune_partner";
import { pruneSchedule } from "./prune_schedule";
import { formatProfile } from "./format_profile";
import { fetchWebhook } from "./fetch_webhook";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/transformPayload", route(transformPayload));
app.post("/summarizeThreshold", route(summarizeThreshold));
app.post("/validateWebhook", route(validateWebhook));
app.post("/buildWindow", route(buildWindow));
app.post("/prunePartner", route(prunePartner));
app.post("/pruneSchedule", route(pruneSchedule));
app.post("/formatProfile/:id", route(formatProfile));
app.post("/fetchWebhook", route(fetchWebhook));

app.listen(3000, "0.0.0.0");
