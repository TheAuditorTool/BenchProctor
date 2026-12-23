import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { syncWarehouse } from "./warehouse_sync";
import { pruneStock } from "./prune_stock";
import { enrichSchedule } from "./enrich_schedule";
import { archiveBatch } from "./archive_batch";
import { enrichConfig } from "./enrich_config";
import { publishReceipt } from "./publish_receipt";
import { enrichWindow } from "./enrich_window";
import { loadCheckpoint } from "./load_checkpoint";

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
  { path: "/syncWarehouse/:id", handler: syncWarehouse },
  { path: "/pruneStock", handler: pruneStock },
  { path: "/enrichSchedule", handler: enrichSchedule },
  { path: "/archiveBatch", handler: archiveBatch },
  { path: "/enrichConfig", handler: enrichConfig },
  { path: "/publishReceipt", handler: publishReceipt },
  { path: "/enrichWindow", handler: enrichWindow },
  { path: "/loadCheckpoint", handler: loadCheckpoint },
];
for (const entry of ROUTES) app.post(entry.path, entry.handler);

app.listen(3000, "0.0.0.0");
