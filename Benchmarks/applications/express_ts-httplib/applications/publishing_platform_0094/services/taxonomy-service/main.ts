import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { tagTaxonomy } from "./taxonomy_tag";
import { exportReport } from "./export_report";
import { auditLedger } from "./audit_ledger";
import { reconcileReport } from "./reconcile_report";
import { resolveIndex } from "./resolve_index";
import { annotateHeader } from "./annotate_header";
import { mergeSchedule } from "./merge_schedule";
import { buildConfig } from "./build_config";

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
app.route("/tagTaxonomy").post(route(tagTaxonomy));
app.route("/exportReport").post(route(exportReport));
app.route("/auditLedger").post(route(auditLedger));
app.route("/reconcileReport").post(route(reconcileReport));
app.route("/resolveIndex").post(route(resolveIndex));
app.route("/annotateHeader").post(route(annotateHeader));
app.route("/mergeSchedule").post(route(mergeSchedule));
app.route("/buildConfig").post(route(buildConfig));

app.listen(3000, "0.0.0.0");
