import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { schedulePayout } from "./payout_schedule";
import { buildDigest } from "./build_digest";
import { verifyPayout } from "./verify_payout";
import { pruneRecord } from "./prune_record";
import { auditSchedule } from "./audit_schedule";
import { annotateThreshold } from "./annotate_threshold";
import { reconcileBatch } from "./reconcile_batch";
import { compactRoster } from "./compact_roster";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/schedulePayout", express.Router({ mergeParams: true }).post("/", route(schedulePayout)));
app.use("/buildDigest", express.Router({ mergeParams: true }).post("/", route(buildDigest)));
app.use("/verifyPayout", express.Router({ mergeParams: true }).post("/", route(verifyPayout)));
app.use("/pruneRecord", express.Router({ mergeParams: true }).post("/", route(pruneRecord)));
app.use("/auditSchedule", express.Router({ mergeParams: true }).post("/", route(auditSchedule)));
app.use("/annotateThreshold", express.Router({ mergeParams: true }).post("/", route(annotateThreshold)));
app.use("/reconcileBatch", express.Router({ mergeParams: true }).post("/", route(reconcileBatch)));
app.use("/compactRoster", express.Router({ mergeParams: true }).post("/", route(compactRoster)));

app.listen(3000, "0.0.0.0");
