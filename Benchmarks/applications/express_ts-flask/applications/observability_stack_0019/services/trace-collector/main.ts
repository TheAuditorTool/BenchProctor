import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { collectTrace } from "./trace_collect";
import { resolveManifest } from "./resolve_manifest";
import { validateProfile } from "./validate_profile";
import { loadCheckpoint } from "./load_checkpoint";
import { buildBundle } from "./build_bundle";
import { formatSummary } from "./format_summary";
import { auditThreshold } from "./audit_threshold";
import { renderSnapshot } from "./render_snapshot";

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
app.route("/collectTrace").post(route(collectTrace));
app.route("/resolveManifest").post(route(resolveManifest));
app.route("/validateProfile").post(route(validateProfile));
app.route("/loadCheckpoint").post(route(loadCheckpoint));
app.route("/buildBundle").post(route(buildBundle));
app.route("/formatSummary").post(route(formatSummary));
app.route("/auditThreshold").post(route(auditThreshold));
app.route("/renderSnapshot/:id").post(route(renderSnapshot));

app.listen(3000, "0.0.0.0");
