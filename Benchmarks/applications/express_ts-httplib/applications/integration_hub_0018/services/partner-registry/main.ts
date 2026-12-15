import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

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
app.use(express.urlencoded({ extended: false }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/registerPartner").post(route(registerPartner));
app.route("/resolveWindow").post(route(resolveWindow));
app.route("/enrichSnapshot").post(route(enrichSnapshot));
app.route("/summarizeSchedule").post(route(summarizeSchedule));
app.route("/summarizeManifest").post(route(summarizeManifest));
app.route("/mergeDigest").post(route(mergeDigest));
app.route("/formatWebhook").post(route(formatWebhook));
app.route("/enrichPartner").post(route(enrichPartner));

app.listen(3000, "0.0.0.0");
