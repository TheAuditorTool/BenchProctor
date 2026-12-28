import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { applyWatermark } from "./watermark_apply";
import { pruneWindow } from "./prune_window";
import { summarizeManifest } from "./summarize_manifest";
import { mergeCaption } from "./merge_caption";
import { summarizeProfile } from "./summarize_profile";
import { exportReceipt } from "./export_receipt";
import { mergeWindow } from "./merge_window";
import { annotateSummary } from "./annotate_summary";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/applyWatermark", handler: applyWatermark },
  { path: "/pruneWindow", handler: pruneWindow },
  { path: "/summarizeManifest", handler: summarizeManifest },
  { path: "/mergeCaption", handler: mergeCaption },
  { path: "/summarizeProfile", handler: summarizeProfile },
  { path: "/exportReceipt", handler: exportReceipt },
  { path: "/mergeWindow", handler: mergeWindow },
  { path: "/annotateSummary", handler: annotateSummary },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
