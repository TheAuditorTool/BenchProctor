import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { sweepRetention } from "./retention_sweep";
import { annotateTrace } from "./annotate_trace";
import { verifyWindow } from "./verify_window";
import { resolveLedger } from "./resolve_ledger";
import { buildConfig } from "./build_config";
import { buildSample } from "./build_sample";
import { reconcileSnapshot } from "./reconcile_snapshot";
import { exportMetric } from "./export_metric";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/sweepRetention", express.Router({ mergeParams: true }).post("/", sweepRetention));
app.use("/annotateTrace", express.Router({ mergeParams: true }).post("/", annotateTrace));
app.use("/verifyWindow", express.Router({ mergeParams: true }).post("/", verifyWindow));
app.use("/resolveLedger", express.Router({ mergeParams: true }).post("/", resolveLedger));
app.use("/buildConfig", express.Router({ mergeParams: true }).post("/", buildConfig));
app.use("/buildSample", express.Router({ mergeParams: true }).post("/", buildSample));
app.use("/reconcileSnapshot", express.Router({ mergeParams: true }).post("/", reconcileSnapshot));
app.use("/exportMetric", express.Router({ mergeParams: true }).post("/", exportMetric));

app.listen(3000, "0.0.0.0");
