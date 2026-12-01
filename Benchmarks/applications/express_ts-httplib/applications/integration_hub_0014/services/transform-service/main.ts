import express, { Request, Response } from "express";
import session from "express-session";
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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/transformPayload", transformPayload);
app.post("/summarizeThreshold", summarizeThreshold);
app.post("/validateWebhook", validateWebhook);
app.post("/buildWindow", buildWindow);
app.post("/prunePartner", prunePartner);
app.post("/pruneSchedule", pruneSchedule);
app.post("/formatProfile", formatProfile);
app.post("/fetchWebhook", fetchWebhook);

app.listen(3000, "0.0.0.0");
