import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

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
app.use(express.urlencoded({ extended: false }));
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/configureSample", handler: configureSample },
  { path: "/enrichReport", handler: enrichReport },
  { path: "/auditAlert", handler: auditAlert },
  { path: "/reconcileLedger", handler: reconcileLedger },
  { path: "/normalizeTrace", handler: normalizeTrace },
  { path: "/enrichBundle", handler: enrichBundle },
  { path: "/mergePolicy", handler: mergePolicy },
  { path: "/reconcileWindow", handler: reconcileWindow },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
