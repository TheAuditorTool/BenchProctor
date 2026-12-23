import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { sweepRetention } from "./retention_sweep";
import { pruneSummary } from "./prune_summary";
import { enrichReport } from "./enrich_report";
import { collectSchedule } from "./collect_schedule";
import { annotateAlert } from "./annotate_alert";
import { verifyReceipt } from "./verify_receipt";
import { publishSample } from "./publish_sample";
import { pruneBundle } from "./prune_bundle";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/sweepRetention", express.Router({ mergeParams: true }).post("/", sweepRetention));
app.use("/pruneSummary", express.Router({ mergeParams: true }).post("/", pruneSummary));
app.use("/enrichReport", express.Router({ mergeParams: true }).post("/", enrichReport));
app.use("/collectSchedule", express.Router({ mergeParams: true }).post("/", collectSchedule));
app.use("/annotateAlert", express.Router({ mergeParams: true }).post("/", annotateAlert));
app.use("/verifyReceipt", express.Router({ mergeParams: true }).post("/", verifyReceipt));
app.use("/publishSample", express.Router({ mergeParams: true }).post("/", publishSample));
app.use("/pruneBundle", express.Router({ mergeParams: true }).post("/", pruneBundle));

app.listen(3000, "0.0.0.0");
