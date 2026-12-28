import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { mapField } from "./field_mapping";
import { buildDigest } from "./build_digest";
import { exportRecord } from "./export_record";
import { fetchSchedule } from "./fetch_schedule";
import { exportReport } from "./export_report";
import { annotateMapping } from "./annotate_mapping";
import { collectProfile } from "./collect_profile";
import { resolveSchedule } from "./resolve_schedule";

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

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/mapField", handler: route(mapField) },
  { path: "/buildDigest", handler: route(buildDigest) },
  { path: "/exportRecord", handler: route(exportRecord) },
  { path: "/fetchSchedule", handler: route(fetchSchedule) },
  { path: "/exportReport", handler: route(exportReport) },
  { path: "/annotateMapping", handler: route(annotateMapping) },
  { path: "/collectProfile", handler: route(collectProfile) },
  { path: "/resolveSchedule", handler: route(resolveSchedule) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
