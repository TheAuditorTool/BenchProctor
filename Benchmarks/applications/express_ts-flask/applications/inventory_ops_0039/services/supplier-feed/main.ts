import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { pullSupplierFeed } from "./supplier_feed";
import { rotatePolicy } from "./rotate_policy";
import { formatSupplier } from "./format_supplier";
import { collectSupplier } from "./collect_supplier";
import { exportRecord } from "./export_record";
import { enrichBundle } from "./enrich_bundle";
import { collectThreshold } from "./collect_threshold";
import { normalizeRecord } from "./normalize_record";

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
  { path: "/pullSupplierFeed", handler: route(pullSupplierFeed) },
  { path: "/rotatePolicy", handler: route(rotatePolicy) },
  { path: "/formatSupplier", handler: route(formatSupplier) },
  { path: "/collectSupplier", handler: route(collectSupplier) },
  { path: "/exportRecord", handler: route(exportRecord) },
  { path: "/enrichBundle", handler: route(enrichBundle) },
  { path: "/collectThreshold", handler: route(collectThreshold) },
  { path: "/normalizeRecord", handler: route(normalizeRecord) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
