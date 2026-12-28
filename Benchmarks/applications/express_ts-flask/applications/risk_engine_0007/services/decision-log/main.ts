import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { recordDecision } from "./decision_record";
import { annotateCase } from "./annotate_case";
import { verifyBatch } from "./verify_batch";
import { renderSchedule } from "./render_schedule";
import { normalizeDecision } from "./normalize_decision";
import { enrichThreshold } from "./enrich_threshold";
import { publishBatch } from "./publish_batch";
import { pruneRecord } from "./prune_record";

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
app.use("/recordDecision", express.Router({ mergeParams: true }).post("/", recordDecision));
app.use("/annotateCase", express.Router({ mergeParams: true }).post("/", annotateCase));
app.use("/verifyBatch", express.Router({ mergeParams: true }).post("/", verifyBatch));
app.use("/renderSchedule", express.Router({ mergeParams: true }).post("/", renderSchedule));
app.use("/normalizeDecision", express.Router({ mergeParams: true }).post("/", normalizeDecision));
app.use("/enrichThreshold", express.Router({ mergeParams: true }).post("/", enrichThreshold));
app.use("/publishBatch", express.Router({ mergeParams: true }).post("/", publishBatch));
app.use("/pruneRecord", express.Router({ mergeParams: true }).post("/", pruneRecord));

app.listen(3000, "0.0.0.0");
