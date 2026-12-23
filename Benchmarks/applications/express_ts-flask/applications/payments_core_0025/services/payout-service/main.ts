import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { schedulePayout } from "./payout_schedule";
import { publishSchedule } from "./publish_schedule";
import { pruneSnapshot } from "./prune_snapshot";
import { rotateHeader } from "./rotate_header";
import { formatWindow } from "./format_window";
import { verifyDigest } from "./verify_digest";
import { reconcileRecord } from "./reconcile_record";
import { collectReceipt } from "./collect_receipt";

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
app.post("/schedulePayout", schedulePayout);
app.post("/publishSchedule", publishSchedule);
app.post("/pruneSnapshot", pruneSnapshot);
app.post("/rotateHeader", rotateHeader);
app.post("/formatWindow", formatWindow);
app.post("/verifyDigest", verifyDigest);
app.post("/reconcileRecord", reconcileRecord);
app.post("/collectReceipt", collectReceipt);

app.listen(3000, "0.0.0.0");
