import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { createLabel } from "./label_create";
import { archiveManifest } from "./archive_manifest";
import { annotateWaybill } from "./annotate_waybill";
import { enrichProfile } from "./enrich_profile";
import { normalizeBatch } from "./normalize_batch";
import { collectThreshold } from "./collect_threshold";
import { verifyCheckpoint } from "./verify_checkpoint";
import { annotateCheckpoint } from "./annotate_checkpoint";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/createLabel", route(createLabel));
app.post("/archiveManifest", route(archiveManifest));
app.post("/annotateWaybill", route(annotateWaybill));
app.post("/enrichProfile", route(enrichProfile));
app.post("/normalizeBatch", route(normalizeBatch));
app.post("/collectThreshold", route(collectThreshold));
app.post("/verifyCheckpoint", route(verifyCheckpoint));
app.post("/annotateCheckpoint", route(annotateCheckpoint));

app.listen(3000, "0.0.0.0");
