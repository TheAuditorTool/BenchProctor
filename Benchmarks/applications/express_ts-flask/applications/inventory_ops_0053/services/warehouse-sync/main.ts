import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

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
app.use("/syncWarehouse", express.Router({ mergeParams: true }).post("/", route(syncWarehouse)));
app.use("/pruneStock", express.Router({ mergeParams: true }).post("/", route(pruneStock)));
app.use("/enrichSchedule", express.Router({ mergeParams: true }).post("/", route(enrichSchedule)));
app.use("/archiveBatch/:id", express.Router({ mergeParams: true }).post("/", route(archiveBatch)));
app.use("/enrichConfig", express.Router({ mergeParams: true }).post("/", route(enrichConfig)));
app.use("/publishReceipt", express.Router({ mergeParams: true }).post("/", route(publishReceipt)));
app.use("/enrichWindow", express.Router({ mergeParams: true }).post("/", route(enrichWindow)));
app.use("/loadCheckpoint", express.Router({ mergeParams: true }).post("/", route(loadCheckpoint)));

app.listen(3000, "0.0.0.0");
