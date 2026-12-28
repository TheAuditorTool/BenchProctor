import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { enforceQuota } from "./quota_enforce";
import { validateReceipt } from "./validate_receipt";
import { archiveManifest } from "./archive_manifest";
import { summarizeConfig } from "./summarize_config";
import { normalizeReport } from "./normalize_report";
import { reconcilePolicy } from "./reconcile_policy";
import { renderManifest } from "./render_manifest";
import { auditBatch } from "./audit_batch";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/enforceQuota", route(enforceQuota));
app.post("/validateReceipt", route(validateReceipt));
app.post("/archiveManifest", route(archiveManifest));
app.post("/summarizeConfig", route(summarizeConfig));
app.post("/normalizeReport", route(normalizeReport));
app.post("/reconcilePolicy", route(reconcilePolicy));
app.post("/renderManifest", route(renderManifest));
app.post("/auditBatch", route(auditBatch));

app.listen(3000, "0.0.0.0");
