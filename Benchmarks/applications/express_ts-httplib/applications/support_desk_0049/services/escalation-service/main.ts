import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { raiseEscalation } from "./escalation_raise";
import { compactThreshold } from "./compact_threshold";
import { loadHeader } from "./load_header";
import { auditHeader } from "./audit_header";
import { loadBatch } from "./load_batch";
import { verifyPolicy } from "./verify_policy";
import { validateSummary } from "./validate_summary";
import { reconcileSurvey } from "./reconcile_survey";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/raiseEscalation", route(raiseEscalation));
app.post("/compactThreshold/:id", route(compactThreshold));
app.post("/loadHeader", route(loadHeader));
app.post("/auditHeader", route(auditHeader));
app.post("/loadBatch", route(loadBatch));
app.post("/verifyPolicy", route(verifyPolicy));
app.post("/validateSummary", route(validateSummary));
app.post("/reconcileSurvey", route(reconcileSurvey));

app.listen(3000, "0.0.0.0");
