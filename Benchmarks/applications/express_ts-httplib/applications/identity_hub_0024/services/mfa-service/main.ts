import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { verifyMfa } from "./mfa_verify";
import { normalizeCheckpoint } from "./normalize_checkpoint";
import { buildRoster } from "./build_roster";
import { formatProfile } from "./format_profile";
import { resolveManifest } from "./resolve_manifest";
import { buildIndex } from "./build_index";
import { reconcileProfile } from "./reconcile_profile";
import { exportThreshold } from "./export_threshold";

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
app.route("/verifyMfa").post(route(verifyMfa));
app.route("/normalizeCheckpoint").post(route(normalizeCheckpoint));
app.route("/buildRoster/:id").post(route(buildRoster));
app.route("/formatProfile").post(route(formatProfile));
app.route("/resolveManifest").post(route(resolveManifest));
app.route("/buildIndex").post(route(buildIndex));
app.route("/reconcileProfile").post(route(reconcileProfile));
app.route("/exportThreshold").post(route(exportThreshold));

app.listen(3000, "0.0.0.0");
