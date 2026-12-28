import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { runScreening } from "./screening_run";
import { resolveDigest } from "./resolve_digest";
import { compactDecision } from "./compact_decision";
import { summarizeBatch } from "./summarize_batch";
import { formatThreshold } from "./format_threshold";
import { rotateRule } from "./rotate_rule";
import { resolveRoster } from "./resolve_roster";
import { pruneManifest } from "./prune_manifest";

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
app.route("/runScreening").post(route(runScreening));
app.route("/resolveDigest/:id").post(route(resolveDigest));
app.route("/compactDecision").post(route(compactDecision));
app.route("/summarizeBatch").post(route(summarizeBatch));
app.route("/formatThreshold").post(route(formatThreshold));
app.route("/rotateRule").post(route(rotateRule));
app.route("/resolveRoster").post(route(resolveRoster));
app.route("/pruneManifest/:id").post(route(pruneManifest));

app.listen(3000, "0.0.0.0");
