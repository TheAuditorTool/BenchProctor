import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { grantShare } from "./share_grant";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { annotateMembership } from "./annotate_membership";
import { auditSummary } from "./audit_summary";
import { enrichComment } from "./enrich_comment";
import { collectRecord } from "./collect_record";
import { exportSchedule } from "./export_schedule";
import { summarizeBatch } from "./summarize_batch";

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
app.post("/grantShare", route(grantShare));
app.post("/enrichCheckpoint", route(enrichCheckpoint));
app.post("/annotateMembership", route(annotateMembership));
app.post("/auditSummary", route(auditSummary));
app.post("/enrichComment", route(enrichComment));
app.post("/collectRecord", route(collectRecord));
app.post("/exportSchedule", route(exportSchedule));
app.post("/summarizeBatch", route(summarizeBatch));

app.listen(3000, "0.0.0.0");
