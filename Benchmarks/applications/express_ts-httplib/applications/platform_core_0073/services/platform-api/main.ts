import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { provisionTenant } from "./tenant_provision";
import { enrichBundle } from "./enrich_bundle";
import { formatFlag } from "./format_flag";
import { auditFlag } from "./audit_flag";
import { pruneHeader } from "./prune_header";
import { validateReport } from "./validate_report";
import { fetchConfig } from "./fetch_config";
import { annotateSecret } from "./annotate_secret";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/provisionTenant", handler: provisionTenant },
  { path: "/enrichBundle", handler: enrichBundle },
  { path: "/formatFlag", handler: formatFlag },
  { path: "/auditFlag", handler: auditFlag },
  { path: "/pruneHeader", handler: pruneHeader },
  { path: "/validateReport", handler: validateReport },
  { path: "/fetchConfig", handler: fetchConfig },
  { path: "/annotateSecret", handler: annotateSecret },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
