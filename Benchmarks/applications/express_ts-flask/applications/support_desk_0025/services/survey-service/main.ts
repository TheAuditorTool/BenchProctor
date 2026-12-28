import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { sendSurvey } from "./survey_send";
import { pruneMacro } from "./prune_macro";
import { reconcileProfile } from "./reconcile_profile";
import { publishSnapshot } from "./publish_snapshot";
import { loadRoster } from "./load_roster";
import { collectMacro } from "./collect_macro";
import { formatRoster } from "./format_roster";
import { summarizeIndex } from "./summarize_index";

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
app.route("/sendSurvey").post(route(sendSurvey));
app.route("/pruneMacro").post(route(pruneMacro));
app.route("/reconcileProfile").post(route(reconcileProfile));
app.route("/publishSnapshot").post(route(publishSnapshot));
app.route("/loadRoster").post(route(loadRoster));
app.route("/collectMacro").post(route(collectMacro));
app.route("/formatRoster").post(route(formatRoster));
app.route("/summarizeIndex").post(route(summarizeIndex));

app.listen(3000, "0.0.0.0");
