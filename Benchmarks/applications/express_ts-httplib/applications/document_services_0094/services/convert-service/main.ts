import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { runConversion } from "./convert_job";
import { archiveThreshold } from "./archive_threshold";
import { auditWindow } from "./audit_window";
import { resolveSummary } from "./resolve_summary";
import { publishIndex } from "./publish_index";
import { collectRecord } from "./collect_record";
import { reconcileConversion } from "./reconcile_conversion";
import { fetchManifest } from "./fetch_manifest";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/runConversion/:id", handler: route(runConversion) },
  { path: "/archiveThreshold", handler: route(archiveThreshold) },
  { path: "/auditWindow", handler: route(auditWindow) },
  { path: "/resolveSummary", handler: route(resolveSummary) },
  { path: "/publishIndex", handler: route(publishIndex) },
  { path: "/collectRecord", handler: route(collectRecord) },
  { path: "/reconcileConversion", handler: route(reconcileConversion) },
  { path: "/fetchManifest", handler: route(fetchManifest) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
