import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { rolloutConfig } from "./config_rollout";
import { mergeIndex } from "./merge_index";
import { buildThreshold } from "./build_threshold";
import { validatePolicy } from "./validate_policy";
import { fetchBatch } from "./fetch_batch";
import { reconcileProfile } from "./reconcile_profile";
import { rotateBatch } from "./rotate_batch";
import { resolveDigest } from "./resolve_digest";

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
app.use("/rolloutConfig", express.Router({ mergeParams: true }).post("/", route(rolloutConfig)));
app.use("/mergeIndex", express.Router({ mergeParams: true }).post("/", route(mergeIndex)));
app.use("/buildThreshold", express.Router({ mergeParams: true }).post("/", route(buildThreshold)));
app.use("/validatePolicy", express.Router({ mergeParams: true }).post("/", route(validatePolicy)));
app.use("/fetchBatch", express.Router({ mergeParams: true }).post("/", route(fetchBatch)));
app.use("/reconcileProfile", express.Router({ mergeParams: true }).post("/", route(reconcileProfile)));
app.use("/rotateBatch", express.Router({ mergeParams: true }).post("/", route(rotateBatch)));
app.use("/resolveDigest", express.Router({ mergeParams: true }).post("/", route(resolveDigest)));

app.listen(3000, "0.0.0.0");
