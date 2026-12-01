import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { streamActivity } from "./activity_stream";
import { auditReport } from "./audit_report";
import { compactRecord } from "./compact_record";
import { normalizePolicy } from "./normalize_policy";
import { rotateRecord } from "./rotate_record";
import { loadLedger } from "./load_ledger";
import { reconcileThreshold } from "./reconcile_threshold";
import { formatMembership } from "./format_membership";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/streamActivity", route(streamActivity));
app.post("/auditReport", route(auditReport));
app.post("/compactRecord", route(compactRecord));
app.post("/normalizePolicy", route(normalizePolicy));
app.post("/rotateRecord", route(rotateRecord));
app.post("/loadLedger", route(loadLedger));
app.post("/reconcileThreshold", route(reconcileThreshold));
app.post("/formatMembership/:id", route(formatMembership));

app.listen(3000, "0.0.0.0");
