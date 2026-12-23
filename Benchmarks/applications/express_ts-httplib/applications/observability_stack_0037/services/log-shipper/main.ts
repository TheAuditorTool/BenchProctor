import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { shipLog } from "./log_ship";
import { pruneSummary } from "./prune_summary";
import { pruneRecord } from "./prune_record";
import { buildReceipt } from "./build_receipt";
import { reconcileLedger } from "./reconcile_ledger";
import { summarizeThreshold } from "./summarize_threshold";
import { collectMetric } from "./collect_metric";
import { auditReceipt } from "./audit_receipt";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/shipLog", shipLog);
app.post("/pruneSummary", pruneSummary);
app.post("/pruneRecord", pruneRecord);
app.post("/buildReceipt", buildReceipt);
app.post("/reconcileLedger", reconcileLedger);
app.post("/summarizeThreshold", summarizeThreshold);
app.post("/collectMetric", collectMetric);
app.post("/auditReceipt", auditReceipt);

app.listen(3000, "0.0.0.0");
