import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { verifySignature } from "./signature_verify";
import { loadBatch } from "./load_batch";
import { exportReceipt } from "./export_receipt";
import { enrichWebhook } from "./enrich_webhook";
import { collectSchedule } from "./collect_schedule";
import { summarizePartner } from "./summarize_partner";
import { auditCheckpoint } from "./audit_checkpoint";
import { buildProfile } from "./build_profile";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/verifySignature", route(verifySignature));
app.post("/loadBatch", route(loadBatch));
app.post("/exportReceipt", route(exportReceipt));
app.post("/enrichWebhook", route(enrichWebhook));
app.post("/collectSchedule", route(collectSchedule));
app.post("/summarizePartner", route(summarizePartner));
app.post("/auditCheckpoint", route(auditCheckpoint));
app.post("/buildProfile", route(buildProfile));

app.listen(3000, "0.0.0.0");
