import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { buildManifest } from "./manifest_build";
import { collectSnapshot } from "./collect_snapshot";
import { normalizeSnapshot } from "./normalize_snapshot";
import { exportLabel } from "./export_label";
import { normalizeWindow } from "./normalize_window";
import { enrichCheckpoint } from "./enrich_checkpoint";
import { renderConfig } from "./render_config";
import { annotatePolicy } from "./annotate_policy";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/buildManifest", handler: route(buildManifest) },
  { path: "/collectSnapshot", handler: route(collectSnapshot) },
  { path: "/normalizeSnapshot", handler: route(normalizeSnapshot) },
  { path: "/exportLabel", handler: route(exportLabel) },
  { path: "/normalizeWindow", handler: route(normalizeWindow) },
  { path: "/enrichCheckpoint", handler: route(enrichCheckpoint) },
  { path: "/renderConfig", handler: route(renderConfig) },
  { path: "/annotatePolicy", handler: route(annotatePolicy) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
