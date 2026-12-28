import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { mintToken } from "./token_mint";
import { reconcileConfig } from "./reconcile_config";
import { formatSession } from "./format_session";
import { auditThreshold } from "./audit_threshold";
import { buildReport } from "./build_report";
import { renderConfig } from "./render_config";
import { validateSchedule } from "./validate_schedule";
import { renderSchedule } from "./render_schedule";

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

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/mintToken", express.Router({ mergeParams: true }).post("/", mintToken));
app.use("/reconcileConfig", express.Router({ mergeParams: true }).post("/", reconcileConfig));
app.use("/formatSession", express.Router({ mergeParams: true }).post("/", formatSession));
app.use("/auditThreshold", express.Router({ mergeParams: true }).post("/", auditThreshold));
app.use("/buildReport", express.Router({ mergeParams: true }).post("/", buildReport));
app.use("/renderConfig", express.Router({ mergeParams: true }).post("/", renderConfig));
app.use("/validateSchedule", express.Router({ mergeParams: true }).post("/", validateSchedule));
app.use("/renderSchedule", express.Router({ mergeParams: true }).post("/", renderSchedule));

app.listen(3000, "0.0.0.0");
