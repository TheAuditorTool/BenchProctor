import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { shipLog } from "./log_ship";
import { pruneRoster } from "./prune_roster";
import { collectWindow } from "./collect_window";
import { reconcileThreshold } from "./reconcile_threshold";
import { auditCheckpoint } from "./audit_checkpoint";
import { annotateManifest } from "./annotate_manifest";
import { reconcileRecord } from "./reconcile_record";
import { enrichReceipt } from "./enrich_receipt";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/shipLog", route(shipLog));
app.post("/pruneRoster", route(pruneRoster));
app.post("/collectWindow", route(collectWindow));
app.post("/reconcileThreshold", route(reconcileThreshold));
app.post("/auditCheckpoint", route(auditCheckpoint));
app.post("/annotateManifest", route(annotateManifest));
app.post("/reconcileRecord", route(reconcileRecord));
app.post("/enrichReceipt", route(enrichReceipt));

app.listen(3000, "0.0.0.0");
