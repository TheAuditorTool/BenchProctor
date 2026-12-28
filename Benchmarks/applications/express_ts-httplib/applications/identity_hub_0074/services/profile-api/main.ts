import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { updateProfile } from "./profile_update";
import { summarizeRecord } from "./summarize_record";
import { enrichDigest } from "./enrich_digest";
import { enrichBatch } from "./enrich_batch";
import { formatProfile } from "./format_profile";
import { collectReport } from "./collect_report";
import { enrichLedger } from "./enrich_ledger";
import { summarizeCheckpoint } from "./summarize_checkpoint";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/updateProfile", handler: route(updateProfile) },
  { path: "/summarizeRecord", handler: route(summarizeRecord) },
  { path: "/enrichDigest", handler: route(enrichDigest) },
  { path: "/enrichBatch", handler: route(enrichBatch) },
  { path: "/formatProfile", handler: route(formatProfile) },
  { path: "/collectReport", handler: route(collectReport) },
  { path: "/enrichLedger", handler: route(enrichLedger) },
  { path: "/summarizeCheckpoint", handler: route(summarizeCheckpoint) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
