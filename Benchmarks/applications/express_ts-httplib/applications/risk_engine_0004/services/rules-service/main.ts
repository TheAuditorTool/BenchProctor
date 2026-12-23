import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/evaluateRule", express.Router({ mergeParams: true }).post("/", route(evaluateRule)));
app.use("/annotateDecision", express.Router({ mergeParams: true }).post("/", route(annotateDecision)));
app.use("/formatSchedule", express.Router({ mergeParams: true }).post("/", route(formatSchedule)));
app.use("/resolveCheckpoint", express.Router({ mergeParams: true }).post("/", route(resolveCheckpoint)));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", route(enrichThreshold)));
app.use("/annotateManifest", express.Router({ mergeParams: true }).post("/", route(annotateManifest)));
app.use("/auditBatch", express.Router({ mergeParams: true }).post("/", route(auditBatch)));
app.use("/compactConfig", express.Router({ mergeParams: true }).post("/", route(compactConfig)));

app.listen(3000, "0.0.0.0");
