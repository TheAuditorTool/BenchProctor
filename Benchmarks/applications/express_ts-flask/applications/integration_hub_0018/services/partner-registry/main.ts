import express, { Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { registerPartner } from "./partner_register";
import { resolveWindow } from "./resolve_window";
import { enrichSnapshot } from "./enrich_snapshot";
import { summarizeSchedule } from "./summarize_schedule";
import { summarizeManifest } from "./summarize_manifest";
import { mergeDigest } from "./merge_digest";
import { formatWebhook } from "./format_webhook";
import { enrichPartner } from "./enrich_partner";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/registerPartner", express.Router({ mergeParams: true }).post("/", registerPartner));
app.use("/resolveWindow", express.Router({ mergeParams: true }).post("/", resolveWindow));
app.use("/enrichSnapshot", express.Router({ mergeParams: true }).post("/", enrichSnapshot));
app.use("/summarizeSchedule", express.Router({ mergeParams: true }).post("/", summarizeSchedule));
app.use("/summarizeManifest", express.Router({ mergeParams: true }).post("/", summarizeManifest));
app.use("/mergeDigest", express.Router({ mergeParams: true }).post("/", mergeDigest));
app.use("/formatWebhook", express.Router({ mergeParams: true }).post("/", formatWebhook));
app.use("/enrichPartner", express.Router({ mergeParams: true }).post("/", enrichPartner));

app.listen(3000, "0.0.0.0");
