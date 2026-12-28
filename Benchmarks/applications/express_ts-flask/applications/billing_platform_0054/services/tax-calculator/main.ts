import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { computeTax } from "./tax_rate";
import { archiveBatch } from "./archive_batch";
import { auditBatch } from "./audit_batch";
import { archiveConfig } from "./archive_config";
import { formatRecord } from "./format_record";
import { normalizeRoster } from "./normalize_roster";
import { collectPolicy } from "./collect_policy";
import { auditPolicy } from "./audit_policy";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/computeTax", express.Router({ mergeParams: true }).post("/", computeTax));
app.use("/archiveBatch/:id", express.Router({ mergeParams: true }).post("/", archiveBatch));
app.use("/auditBatch", express.Router({ mergeParams: true }).post("/", auditBatch));
app.use("/archiveConfig", express.Router({ mergeParams: true }).post("/", archiveConfig));
app.use("/formatRecord", express.Router({ mergeParams: true }).post("/", formatRecord));
app.use("/normalizeRoster", express.Router({ mergeParams: true }).post("/", normalizeRoster));
app.use("/collectPolicy", express.Router({ mergeParams: true }).post("/", collectPolicy));
app.use("/auditPolicy", express.Router({ mergeParams: true }).post("/", auditPolicy));

app.listen(3000, "0.0.0.0");
