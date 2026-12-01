import express, { NextFunction, Request, Response } from "express";
import session from "express-session";
import multer from "multer";

import { recordBounce } from "./bounce_record";
import { resolveRoster } from "./resolve_roster";
import { exportReceipt } from "./export_receipt";
import { pruneSchedule } from "./prune_schedule";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { auditProfile } from "./audit_profile";
import { validateSchedule } from "./validate_schedule";
import { exportSummary } from "./export_summary";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/recordBounce", route(recordBounce));
app.post("/resolveRoster", route(resolveRoster));
app.post("/exportReceipt/:id", route(exportReceipt));
app.post("/pruneSchedule", route(pruneSchedule));
app.post("/enrichCheckpoint", route(enrichCheckpoint));
app.post("/auditProfile", route(auditProfile));
app.post("/validateSchedule", route(validateSchedule));
app.post("/exportSummary", route(exportSummary));

app.listen(3000, "0.0.0.0");
