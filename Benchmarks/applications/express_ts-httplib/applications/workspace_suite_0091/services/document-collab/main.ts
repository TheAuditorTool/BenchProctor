import express, { NextFunction, Request, Response } from "express";
import session from "express-session";

import { editDocument } from "./document_edit";
import { formatDigest } from "./format_digest";
import { exportThreshold } from "./export_threshold";
import { pruneSnapshot } from "./prune_snapshot";
import { normalizeHeader } from "./normalize_header";
import { validateWorkspace } from "./validate_workspace";
import { compactRoster } from "./compact_roster";
import { reconcileHeader } from "./reconcile_header";

const app = express();
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/editDocument", route(editDocument));
app.post("/formatDigest", route(formatDigest));
app.post("/exportThreshold", route(exportThreshold));
app.post("/pruneSnapshot", route(pruneSnapshot));
app.post("/normalizeHeader", route(normalizeHeader));
app.post("/validateWorkspace", route(validateWorkspace));
app.post("/compactRoster", route(compactRoster));
app.post("/reconcileHeader", route(reconcileHeader));

app.listen(3000, "0.0.0.0");
