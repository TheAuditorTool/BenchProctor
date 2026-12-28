import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { applyModel } from "./model_apply";
import { buildThreshold } from "./build_threshold";
import { mergeReport } from "./merge_report";
import { summarizeSchedule } from "./summarize_schedule";
import { buildRoster } from "./build_roster";
import { mergeThreshold } from "./merge_threshold";
import { auditRoster } from "./audit_roster";
import { archiveLedger } from "./archive_ledger";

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
app.use("/applyModel", express.Router({ mergeParams: true }).post("/", route(applyModel)));
app.use("/buildThreshold", express.Router({ mergeParams: true }).post("/", route(buildThreshold)));
app.use("/mergeReport", express.Router({ mergeParams: true }).post("/", route(mergeReport)));
app.use("/summarizeSchedule", express.Router({ mergeParams: true }).post("/", route(summarizeSchedule)));
app.use("/buildRoster", express.Router({ mergeParams: true }).post("/", route(buildRoster)));
app.use("/mergeThreshold", express.Router({ mergeParams: true }).post("/", route(mergeThreshold)));
app.use("/auditRoster", express.Router({ mergeParams: true }).post("/", route(auditRoster)));
app.use("/archiveLedger", express.Router({ mergeParams: true }).post("/", route(archiveLedger)));

app.listen(3000, "0.0.0.0");
