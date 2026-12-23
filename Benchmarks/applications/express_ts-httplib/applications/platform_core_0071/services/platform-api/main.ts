import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { provisionTenant } from "./tenant_provision";
import { fetchPolicy } from "./fetch_policy";
import { enrichSecret } from "./enrich_secret";
import { buildRecord } from "./build_record";
import { formatSummary } from "./format_summary";
import { formatThreshold } from "./format_threshold";
import { collectSummary } from "./collect_summary";
import { reconcileCheckpoint } from "./reconcile_checkpoint";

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
  { path: "/provisionTenant", handler: route(provisionTenant) },
  { path: "/fetchPolicy", handler: route(fetchPolicy) },
  { path: "/enrichSecret", handler: route(enrichSecret) },
  { path: "/buildRecord", handler: route(buildRecord) },
  { path: "/formatSummary", handler: route(formatSummary) },
  { path: "/formatThreshold", handler: route(formatThreshold) },
  { path: "/collectSummary", handler: route(collectSummary) },
  { path: "/reconcileCheckpoint", handler: route(reconcileCheckpoint) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
