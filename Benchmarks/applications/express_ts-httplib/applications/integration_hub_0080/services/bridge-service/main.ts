import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { bridgeQueue } from "./queue_bridge";
import { normalizeProfile } from "./normalize_profile";
import { loadReceipt } from "./load_receipt";
import { reconcileLedger } from "./reconcile_ledger";
import { archiveSchedule } from "./archive_schedule";
import { reconcileProfile } from "./reconcile_profile";
import { compactBatch } from "./compact_batch";
import { fetchConfig } from "./fetch_config";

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
app.use("/bridgeQueue", express.Router({ mergeParams: true }).post("/", route(bridgeQueue)));
app.use("/normalizeProfile", express.Router({ mergeParams: true }).post("/", route(normalizeProfile)));
app.use("/loadReceipt", express.Router({ mergeParams: true }).post("/", route(loadReceipt)));
app.use("/reconcileLedger", express.Router({ mergeParams: true }).post("/", route(reconcileLedger)));
app.use("/archiveSchedule", express.Router({ mergeParams: true }).post("/", route(archiveSchedule)));
app.use("/reconcileProfile", express.Router({ mergeParams: true }).post("/", route(reconcileProfile)));
app.use("/compactBatch", express.Router({ mergeParams: true }).post("/", route(compactBatch)));
app.use("/fetchConfig", express.Router({ mergeParams: true }).post("/", route(fetchConfig)));

app.listen(3000, "0.0.0.0");
