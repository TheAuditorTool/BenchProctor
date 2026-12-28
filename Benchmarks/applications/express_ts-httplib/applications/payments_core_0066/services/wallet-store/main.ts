import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { creditWallet } from "./wallet_credit";
import { enrichManifest } from "./enrich_manifest";
import { formatSnapshot } from "./format_snapshot";
import { loadBatch } from "./load_batch";
import { rotateDigest } from "./rotate_digest";
import { compactRecord } from "./compact_record";
import { compactSchedule } from "./compact_schedule";
import { annotateReport } from "./annotate_report";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/creditWallet", handler: route(creditWallet) },
  { path: "/enrichManifest", handler: route(enrichManifest) },
  { path: "/formatSnapshot", handler: route(formatSnapshot) },
  { path: "/loadBatch", handler: route(loadBatch) },
  { path: "/rotateDigest", handler: route(rotateDigest) },
  { path: "/compactRecord", handler: route(compactRecord) },
  { path: "/compactSchedule", handler: route(compactSchedule) },
  { path: "/annotateReport", handler: route(annotateReport) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
