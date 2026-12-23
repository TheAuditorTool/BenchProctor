import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { adjustStock } from "./stock_adjust";
import { archiveSummary } from "./archive_summary";
import { exportWindow } from "./export_window";
import { auditRoster } from "./audit_roster";
import { verifyDigest } from "./verify_digest";
import { reconcileCheckpoint } from "./reconcile_checkpoint";
import { resolveAllocation } from "./resolve_allocation";
import { summarizeReport } from "./summarize_report";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

const app = express();
app.use(limiter);
app.use(sameSite);
app.use(express.json());
app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/adjustStock").post(route(adjustStock));
app.route("/archiveSummary").post(route(archiveSummary));
app.route("/exportWindow/:id").post(route(exportWindow));
app.route("/auditRoster").post(route(auditRoster));
app.route("/verifyDigest").post(route(verifyDigest));
app.route("/reconcileCheckpoint").post(route(reconcileCheckpoint));
app.route("/resolveAllocation").post(route(resolveAllocation));
app.route("/summarizeReport").post(route(summarizeReport));

app.listen(3000, "0.0.0.0");
