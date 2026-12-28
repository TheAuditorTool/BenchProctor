import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { renderPreview } from "./preview_render";
import { formatRecord } from "./format_record";
import { reconcileSchedule } from "./reconcile_schedule";
import { formatBatch } from "./format_batch";
import { formatConfig } from "./format_config";
import { annotateProfile } from "./annotate_profile";
import { publishProfile } from "./publish_profile";
import { mergeCheckpoint } from "./merge_checkpoint";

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
app.route("/renderPreview").post(renderPreview);
app.route("/formatRecord").post(formatRecord);
app.route("/reconcileSchedule").post(reconcileSchedule);
app.route("/formatBatch").post(formatBatch);
app.route("/formatConfig").post(formatConfig);
app.route("/annotateProfile").post(annotateProfile);
app.route("/publishProfile").post(publishProfile);
app.route("/mergeCheckpoint").post(mergeCheckpoint);

app.listen(3000, "0.0.0.0");
