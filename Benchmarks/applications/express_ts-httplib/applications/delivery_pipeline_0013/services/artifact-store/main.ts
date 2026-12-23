import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.post("/publishArtifact", publishArtifact);
app.post("/mergeRoster", mergeRoster);
app.post("/fetchThreshold", fetchThreshold);
app.post("/verifyRecord", verifyRecord);
app.post("/pruneReceipt", pruneReceipt);
app.post("/buildReport", buildReport);
app.post("/reconcileRelease", reconcileRelease);
app.post("/validateSummary", validateSummary);

app.listen(3000, "0.0.0.0");
