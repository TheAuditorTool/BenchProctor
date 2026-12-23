import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { applyWatermark } from "./watermark_apply";
import { exportProfile } from "./export_profile";
import { formatProfile } from "./format_profile";
import { loadReport } from "./load_report";
import { reconcileThreshold } from "./reconcile_threshold";
import { resolveConfig } from "./resolve_config";
import { pruneConfig } from "./prune_config";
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
app.use(multer().any());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/applyWatermark", express.Router({ mergeParams: true }).post("/", route(applyWatermark)));
app.use("/exportProfile", express.Router({ mergeParams: true }).post("/", route(exportProfile)));
app.use("/formatProfile", express.Router({ mergeParams: true }).post("/", route(formatProfile)));
app.use("/loadReport", express.Router({ mergeParams: true }).post("/", route(loadReport)));
app.use("/reconcileThreshold", express.Router({ mergeParams: true }).post("/", route(reconcileThreshold)));
app.use("/resolveConfig", express.Router({ mergeParams: true }).post("/", route(resolveConfig)));
app.use("/pruneConfig", express.Router({ mergeParams: true }).post("/", route(pruneConfig)));
app.use("/fetchConfig", express.Router({ mergeParams: true }).post("/", route(fetchConfig)));

app.listen(3000, "0.0.0.0");
