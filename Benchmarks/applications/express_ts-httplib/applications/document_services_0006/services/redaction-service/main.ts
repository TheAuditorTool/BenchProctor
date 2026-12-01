import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { applyRedaction } from "./redaction_apply";
import { renderManifest } from "./render_manifest";
import { archiveAttachment } from "./archive_attachment";
import { formatReport } from "./format_report";
import { enrichPolicy } from "./enrich_policy";
import { normalizeRoster } from "./normalize_roster";
import { reconcileRedaction } from "./reconcile_redaction";
import { annotateSchedule } from "./annotate_schedule";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/applyRedaction", route(applyRedaction));
app.post("/renderManifest", route(renderManifest));
app.post("/archiveAttachment", route(archiveAttachment));
app.post("/formatReport", route(formatReport));
app.post("/enrichPolicy", route(enrichPolicy));
app.post("/normalizeRoster", route(normalizeRoster));
app.post("/reconcileRedaction", route(reconcileRedaction));
app.post("/annotateSchedule", route(annotateSchedule));

app.listen(3000, "0.0.0.0");
