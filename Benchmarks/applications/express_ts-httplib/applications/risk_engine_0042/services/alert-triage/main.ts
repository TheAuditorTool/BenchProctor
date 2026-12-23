import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { triageAlert } from "./alert_triage";
import { buildProfile } from "./build_profile";
import { publishRoster } from "./publish_roster";
import { renderThreshold } from "./render_threshold";
import { pruneSchedule } from "./prune_schedule";
import { pruneDecision } from "./prune_decision";
import { auditSnapshot } from "./audit_snapshot";
import { fetchSchedule } from "./fetch_schedule";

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
app.use("/triageAlert", express.Router({ mergeParams: true }).post("/", route(triageAlert)));
app.use("/buildProfile", express.Router({ mergeParams: true }).post("/", route(buildProfile)));
app.use("/publishRoster", express.Router({ mergeParams: true }).post("/", route(publishRoster)));
app.use("/renderThreshold", express.Router({ mergeParams: true }).post("/", route(renderThreshold)));
app.use("/pruneSchedule", express.Router({ mergeParams: true }).post("/", route(pruneSchedule)));
app.use("/pruneDecision", express.Router({ mergeParams: true }).post("/", route(pruneDecision)));
app.use("/auditSnapshot", express.Router({ mergeParams: true }).post("/", route(auditSnapshot)));
app.use("/fetchSchedule", express.Router({ mergeParams: true }).post("/", route(fetchSchedule)));

app.listen(3000, "0.0.0.0");
