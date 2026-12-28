import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { saveRevision } from "./revision_save";
import { reconcileDigest } from "./reconcile_digest";
import { summarizeBundle } from "./summarize_bundle";
import { exportThreshold } from "./export_threshold";
import { collectReport } from "./collect_report";
import { reconcileSummary } from "./reconcile_summary";
import { annotateRoster } from "./annotate_roster";
import { auditHeader } from "./audit_header";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/saveRevision", express.Router({ mergeParams: true }).post("/", route(saveRevision)));
app.use("/reconcileDigest", express.Router({ mergeParams: true }).post("/", route(reconcileDigest)));
app.use("/summarizeBundle", express.Router({ mergeParams: true }).post("/", route(summarizeBundle)));
app.use("/exportThreshold", express.Router({ mergeParams: true }).post("/", route(exportThreshold)));
app.use("/collectReport", express.Router({ mergeParams: true }).post("/", route(collectReport)));
app.use("/reconcileSummary", express.Router({ mergeParams: true }).post("/", route(reconcileSummary)));
app.use("/annotateRoster", express.Router({ mergeParams: true }).post("/", route(annotateRoster)));
app.use("/auditHeader", express.Router({ mergeParams: true }).post("/", route(auditHeader)));

app.listen(3000, "0.0.0.0");
