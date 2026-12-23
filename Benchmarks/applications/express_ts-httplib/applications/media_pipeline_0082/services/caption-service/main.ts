import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { extractCaption } from "./caption_extract";
import { exportRecord } from "./export_record";
import { exportReport } from "./export_report";
import { annotateAsset } from "./annotate_asset";
import { buildLedger } from "./build_ledger";
import { exportThreshold } from "./export_threshold";
import { compactDigest } from "./compact_digest";
import { compactReport } from "./compact_report";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/extractCaption").post(extractCaption);
app.route("/exportRecord").post(exportRecord);
app.route("/exportReport").post(exportReport);
app.route("/annotateAsset").post(annotateAsset);
app.route("/buildLedger").post(buildLedger);
app.route("/exportThreshold").post(exportThreshold);
app.route("/compactDigest").post(compactDigest);
app.route("/compactReport/:id").post(compactReport);

app.listen(3000, "0.0.0.0");
