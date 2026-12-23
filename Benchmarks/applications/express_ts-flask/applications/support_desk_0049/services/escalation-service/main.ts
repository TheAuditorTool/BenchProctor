import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { raiseEscalation } from "./escalation_raise";
import { compactThreshold } from "./compact_threshold";
import { loadHeader } from "./load_header";
import { publishEscalation } from "./publish_escalation";
import { validateEscalation } from "./validate_escalation";
import { reconcileIndex } from "./reconcile_index";
import { archiveRecord } from "./archive_record";
import { buildWindow } from "./build_window";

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
app.route("/raiseEscalation").post(route(raiseEscalation));
app.route("/compactThreshold").post(route(compactThreshold));
app.route("/loadHeader").post(route(loadHeader));
app.route("/publishEscalation").post(route(publishEscalation));
app.route("/validateEscalation").post(route(validateEscalation));
app.route("/reconcileIndex").post(route(reconcileIndex));
app.route("/archiveRecord").post(route(archiveRecord));
app.route("/buildWindow").post(route(buildWindow));

app.listen(3000, "0.0.0.0");
