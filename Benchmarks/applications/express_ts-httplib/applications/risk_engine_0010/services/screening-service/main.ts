import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { runScreening } from "./screening_run";
import { fetchHeader } from "./fetch_header";
import { loadThreshold } from "./load_threshold";
import { rotateDecision } from "./rotate_decision";
import { rotateRoster } from "./rotate_roster";
import { validateScreening } from "./validate_screening";
import { buildScreening } from "./build_screening";
import { compactRoster } from "./compact_roster";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.route("/runScreening").post(route(runScreening));
app.route("/fetchHeader").post(route(fetchHeader));
app.route("/loadThreshold").post(route(loadThreshold));
app.route("/rotateDecision").post(route(rotateDecision));
app.route("/rotateRoster").post(route(rotateRoster));
app.route("/validateScreening/:id").post(route(validateScreening));
app.route("/buildScreening").post(route(buildScreening));
app.route("/compactRoster").post(route(compactRoster));

app.listen(3000, "0.0.0.0");
