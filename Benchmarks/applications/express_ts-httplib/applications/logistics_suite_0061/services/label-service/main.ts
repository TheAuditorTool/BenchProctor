import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { createLabel } from "./label_create";
import { renderHeader } from "./render_header";
import { verifyRecord } from "./verify_record";
import { pruneBundle } from "./prune_bundle";
import { formatWaybill } from "./format_waybill";
import { exportWaybill } from "./export_waybill";
import { normalizeCheckpoint } from "./normalize_checkpoint";
import { collectRoster } from "./collect_roster";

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
app.use(multer().any());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
const ROUTES = [
  { path: "/createLabel", handler: route(createLabel) },
  { path: "/renderHeader", handler: route(renderHeader) },
  { path: "/verifyRecord", handler: route(verifyRecord) },
  { path: "/pruneBundle", handler: route(pruneBundle) },
  { path: "/formatWaybill", handler: route(formatWaybill) },
  { path: "/exportWaybill", handler: route(exportWaybill) },
  { path: "/normalizeCheckpoint", handler: route(normalizeCheckpoint) },
  { path: "/collectRoster", handler: route(collectRoster) },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
