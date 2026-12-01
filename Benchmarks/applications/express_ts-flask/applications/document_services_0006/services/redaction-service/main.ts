import express, { Request, Response } from "express";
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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/applyRedaction", applyRedaction);
app.post("/renderManifest", renderManifest);
app.post("/archiveAttachment", archiveAttachment);
app.post("/formatReport", formatReport);
app.post("/enrichPolicy", enrichPolicy);
app.post("/normalizeRoster", normalizeRoster);
app.post("/reconcileRedaction", reconcileRedaction);
app.post("/annotateSchedule", annotateSchedule);

app.listen(3000, "0.0.0.0");
