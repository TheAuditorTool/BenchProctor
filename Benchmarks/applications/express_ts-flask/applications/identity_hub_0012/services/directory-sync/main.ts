import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { syncDirectory } from "./directory_sync";
import { renderToken } from "./render_token";
import { validateRoster } from "./validate_roster";
import { publishDevice } from "./publish_device";
import { publishRecord } from "./publish_record";
import { collectSchedule } from "./collect_schedule";
import { annotateRoster } from "./annotate_roster";
import { auditRoster } from "./audit_roster";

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
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/syncDirectory").post(route(syncDirectory));
app.route("/renderToken").post(route(renderToken));
app.route("/validateRoster").post(route(validateRoster));
app.route("/publishDevice").post(route(publishDevice));
app.route("/publishRecord").post(route(publishRecord));
app.route("/collectSchedule").post(route(collectSchedule));
app.route("/annotateRoster").post(route(annotateRoster));
app.route("/auditRoster").post(route(auditRoster));

app.listen(3000, "0.0.0.0");
