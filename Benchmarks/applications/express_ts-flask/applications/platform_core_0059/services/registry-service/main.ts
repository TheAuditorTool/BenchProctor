import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { registerService } from "./service_register";
import { normalizeSecret } from "./normalize_secret";
import { fetchTenant } from "./fetch_tenant";
import { enrichSnapshot } from "./enrich_snapshot";
import { verifyBatch } from "./verify_batch";
import { archiveSummary } from "./archive_summary";
import { verifyWindow } from "./verify_window";
import { exportTenant } from "./export_tenant";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/registerService/:id", handler: registerService },
  { path: "/normalizeSecret", handler: normalizeSecret },
  { path: "/fetchTenant", handler: fetchTenant },
  { path: "/enrichSnapshot", handler: enrichSnapshot },
  { path: "/verifyBatch", handler: verifyBatch },
  { path: "/archiveSummary", handler: archiveSummary },
  { path: "/verifyWindow", handler: verifyWindow },
  { path: "/exportTenant", handler: exportTenant },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
