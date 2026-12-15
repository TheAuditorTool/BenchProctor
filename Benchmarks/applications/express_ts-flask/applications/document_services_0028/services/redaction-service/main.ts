import express, { Request, Response } from "express";
import session from "express-session";

import { applyRedaction } from "./redaction_apply";
import { validateRedaction } from "./validate_redaction";
import { verifyReport } from "./verify_report";
import { formatBatch } from "./format_batch";
import { exportSnapshot } from "./export_snapshot";
import { enrichSchedule } from "./enrich_schedule";
import { pruneProfile } from "./prune_profile";
import { reconcileLedger } from "./reconcile_ledger";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/applyRedaction", handler: applyRedaction },
  { path: "/validateRedaction", handler: validateRedaction },
  { path: "/verifyReport", handler: verifyReport },
  { path: "/formatBatch", handler: formatBatch },
  { path: "/exportSnapshot", handler: exportSnapshot },
  { path: "/enrichSchedule", handler: enrichSchedule },
  { path: "/pruneProfile", handler: pruneProfile },
  { path: "/reconcileLedger", handler: reconcileLedger },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
