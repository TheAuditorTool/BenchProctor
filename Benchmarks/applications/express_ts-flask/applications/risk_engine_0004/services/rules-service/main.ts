import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { evaluateRule } from "./rule_evaluate";
import { annotateDecision } from "./annotate_decision";
import { formatSchedule } from "./format_schedule";
import { resolveCheckpoint } from "./resolve_checkpoint";
import { enrichThreshold } from "./enrich_threshold";
import { annotateManifest } from "./annotate_manifest";
import { auditBatch } from "./audit_batch";
import { compactConfig } from "./compact_config";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/evaluateRule", handler: route(evaluateRule) },
  { path: "/annotateDecision", handler: route(annotateDecision) },
  { path: "/formatSchedule", handler: route(formatSchedule) },
  { path: "/resolveCheckpoint", handler: route(resolveCheckpoint) },
  { path: "/enrichThreshold/:id", handler: route(enrichThreshold) },
  { path: "/annotateManifest", handler: route(annotateManifest) },
  { path: "/auditBatch", handler: route(auditBatch) },
  { path: "/compactConfig", handler: route(compactConfig) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
