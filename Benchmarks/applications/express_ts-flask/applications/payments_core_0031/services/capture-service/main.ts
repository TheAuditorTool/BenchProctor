import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { settleCapture } from "./capture_settle";
import { enrichDispute } from "./enrich_dispute";
import { validateHeader } from "./validate_header";
import { normalizeProfile } from "./normalize_profile";
import { auditCheckpoint } from "./audit_checkpoint";
import { reconcileRecord } from "./reconcile_record";
import { rotateRoster } from "./rotate_roster";
import { compactSchedule } from "./compact_schedule";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/settleCapture", handler: route(settleCapture) },
  { path: "/enrichDispute", handler: route(enrichDispute) },
  { path: "/validateHeader", handler: route(validateHeader) },
  { path: "/normalizeProfile", handler: route(normalizeProfile) },
  { path: "/auditCheckpoint", handler: route(auditCheckpoint) },
  { path: "/reconcileRecord", handler: route(reconcileRecord) },
  { path: "/rotateRoster", handler: route(rotateRoster) },
  { path: "/compactSchedule", handler: route(compactSchedule) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
