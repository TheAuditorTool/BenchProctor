import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { settleCapture } from "./capture_settle";
import { enrichDispute } from "./enrich_dispute";
import { validateHeader } from "./validate_header";
import { collectReceipt } from "./collect_receipt";
import { collectRecord } from "./collect_record";
import { buildDispute } from "./build_dispute";
import { reconcileSchedule } from "./reconcile_schedule";
import { summarizeHeader } from "./summarize_header";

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
app.route("/settleCapture").post(settleCapture);
app.route("/enrichDispute").post(enrichDispute);
app.route("/validateHeader").post(validateHeader);
app.route("/collectReceipt").post(collectReceipt);
app.route("/collectRecord").post(collectRecord);
app.route("/buildDispute").post(buildDispute);
app.route("/reconcileSchedule").post(reconcileSchedule);
app.route("/summarizeHeader").post(summarizeHeader);

app.listen(3000, "0.0.0.0");
