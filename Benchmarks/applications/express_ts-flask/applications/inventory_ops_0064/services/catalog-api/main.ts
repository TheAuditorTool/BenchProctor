import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { lookupSku } from "./sku_lookup";
import { auditManifest } from "./audit_manifest";
import { archiveLedger } from "./archive_ledger";
import { annotateStock } from "./annotate_stock";
import { compactWindow } from "./compact_window";
import { summarizeConfig } from "./summarize_config";
import { validateCheckpoint } from "./validate_checkpoint";
import { publishSupplier } from "./publish_supplier";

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
  { path: "/lookupSku", handler: route(lookupSku) },
  { path: "/auditManifest", handler: route(auditManifest) },
  { path: "/archiveLedger", handler: route(archiveLedger) },
  { path: "/annotateStock", handler: route(annotateStock) },
  { path: "/compactWindow", handler: route(compactWindow) },
  { path: "/summarizeConfig", handler: route(summarizeConfig) },
  { path: "/validateCheckpoint", handler: route(validateCheckpoint) },
  { path: "/publishSupplier", handler: route(publishSupplier) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
