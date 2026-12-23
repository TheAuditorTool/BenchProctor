import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { sweepRetention } from "./retention_sweep";
import { normalizeSummary } from "./normalize_summary";
import { validateThreshold } from "./validate_threshold";
import { summarizeSample } from "./summarize_sample";
import { enrichSnapshot } from "./enrich_snapshot";
import { normalizeCheckpoint } from "./normalize_checkpoint";
import { reconcileReceipt } from "./reconcile_receipt";
import { auditSummary } from "./audit_summary";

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
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/sweepRetention").post(route(sweepRetention));
app.route("/normalizeSummary").post(route(normalizeSummary));
app.route("/validateThreshold").post(route(validateThreshold));
app.route("/summarizeSample").post(route(summarizeSample));
app.route("/enrichSnapshot").post(route(enrichSnapshot));
app.route("/normalizeCheckpoint").post(route(normalizeCheckpoint));
app.route("/reconcileReceipt").post(route(reconcileReceipt));
app.route("/auditSummary").post(route(auditSummary));

app.listen(3000, "0.0.0.0");
