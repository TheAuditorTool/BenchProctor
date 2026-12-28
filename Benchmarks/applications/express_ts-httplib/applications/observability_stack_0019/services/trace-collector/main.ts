import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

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
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
app.post("/collectTrace", route(collectTrace));
app.post("/resolveManifest", route(resolveManifest));
app.post("/validateProfile", route(validateProfile));
app.post("/loadCheckpoint", route(loadCheckpoint));
app.post("/buildBundle", route(buildBundle));
app.post("/formatSummary", route(formatSummary));
app.post("/auditThreshold", route(auditThreshold));
app.post("/renderSnapshot", route(renderSnapshot));

app.listen(3000, "0.0.0.0");
