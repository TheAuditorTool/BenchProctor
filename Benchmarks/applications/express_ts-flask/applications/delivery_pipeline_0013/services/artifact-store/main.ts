import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { publishArtifact } from "./artifact_publish";
import { mergeRoster } from "./merge_roster";
import { fetchThreshold } from "./fetch_threshold";
import { verifyRecord } from "./verify_record";
import { pruneReceipt } from "./prune_receipt";
import { buildReport } from "./build_report";
import { reconcileRelease } from "./reconcile_release";
import { validateSummary } from "./validate_summary";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/publishArtifact", route(publishArtifact));
app.post("/mergeRoster", route(mergeRoster));
app.post("/fetchThreshold", route(fetchThreshold));
app.post("/verifyRecord", route(verifyRecord));
app.post("/pruneReceipt/:id", route(pruneReceipt));
app.post("/buildReport", route(buildReport));
app.post("/reconcileRelease", route(reconcileRelease));
app.post("/validateSummary", route(validateSummary));

app.listen(3000, "0.0.0.0");
