import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { createLabel } from "./label_create";
import { mergeCheckpoint } from "./merge_checkpoint";
import { compactReceipt } from "./compact_receipt";
import { reconcileRecord } from "./reconcile_record";
import { pruneSummary } from "./prune_summary";
import { fetchSummary } from "./fetch_summary";
import { rotateSchedule } from "./rotate_schedule";
import { resolveWaybill } from "./resolve_waybill";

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
app.use("/createLabel", express.Router({ mergeParams: true }).post("/", route(createLabel)));
app.use("/mergeCheckpoint", express.Router({ mergeParams: true }).post("/", route(mergeCheckpoint)));
app.use("/compactReceipt", express.Router({ mergeParams: true }).post("/", route(compactReceipt)));
app.use("/reconcileRecord", express.Router({ mergeParams: true }).post("/", route(reconcileRecord)));
app.use("/pruneSummary", express.Router({ mergeParams: true }).post("/", route(pruneSummary)));
app.use("/fetchSummary", express.Router({ mergeParams: true }).post("/", route(fetchSummary)));
app.use("/rotateSchedule", express.Router({ mergeParams: true }).post("/", route(rotateSchedule)));
app.use("/resolveWaybill", express.Router({ mergeParams: true }).post("/", route(resolveWaybill)));

app.listen(3000, "0.0.0.0");
