import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { configureSample } from "./sample_config";
import { enrichReport } from "./enrich_report";
import { auditAlert } from "./audit_alert";
import { reconcileLedger } from "./reconcile_ledger";
import { normalizeTrace } from "./normalize_trace";
import { enrichBundle } from "./enrich_bundle";
import { mergePolicy } from "./merge_policy";
import { reconcileWindow } from "./reconcile_window";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/configureSample").post(configureSample);
app.route("/enrichReport").post(enrichReport);
app.route("/auditAlert").post(auditAlert);
app.route("/reconcileLedger").post(reconcileLedger);
app.route("/normalizeTrace").post(normalizeTrace);
app.route("/enrichBundle").post(enrichBundle);
app.route("/mergePolicy").post(mergePolicy);
app.route("/reconcileWindow/:id").post(reconcileWindow);

app.listen(3000, "0.0.0.0");
