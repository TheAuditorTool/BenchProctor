import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { sendSurvey } from "./survey_send";
import { publishMacro } from "./publish_macro";
import { reconcileIndex } from "./reconcile_index";
import { publishBatch } from "./publish_batch";
import { resolveSurvey } from "./resolve_survey";
import { rotateDigest } from "./rotate_digest";
import { verifyLedger } from "./verify_ledger";
import { buildMacro } from "./build_macro";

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
app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));

const route = (handler: (req: Request, res: Response) => Promise<unknown>) => (req: Request, res: Response, next: NextFunction): void => {
  handler(req, res).catch(next);
};

app.get("/health", (_req: Request, res: Response) => res.json({ status: "ok" }));
app.use("/sendSurvey", express.Router({ mergeParams: true }).post("/", route(sendSurvey)));
app.use("/publishMacro", express.Router({ mergeParams: true }).post("/", route(publishMacro)));
app.use("/reconcileIndex", express.Router({ mergeParams: true }).post("/", route(reconcileIndex)));
app.use("/publishBatch", express.Router({ mergeParams: true }).post("/", route(publishBatch)));
app.use("/resolveSurvey", express.Router({ mergeParams: true }).post("/", route(resolveSurvey)));
app.use("/rotateDigest/:id", express.Router({ mergeParams: true }).post("/", route(rotateDigest)));
app.use("/verifyLedger", express.Router({ mergeParams: true }).post("/", route(verifyLedger)));
app.use("/buildMacro", express.Router({ mergeParams: true }).post("/", route(buildMacro)));

app.listen(3000, "0.0.0.0");
